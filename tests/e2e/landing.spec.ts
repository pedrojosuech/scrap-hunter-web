import { expect, test } from "@playwright/test";

test.describe("Scrap Hunter Landing Page E2E", () => {
  test("renderiza todas las secciones clave, enlaces WhatsApp y metadata SEO", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/SCRAP HUNTER C\.A\./i);

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText(/Metales No Ferrosos Listos para/i);

    // Verifica datos legales reales y secciones
    await expect(page.locator("footer").getByText(/J-41260666-2/).first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Nuestras Actividades Principales/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Exportamos a Todo el Mundo/i }),
    ).toBeVisible();

    // Verifica enlace de WhatsApp oficial
    const whatsappLinks = page.locator('a[href*="wa.me/584124498926"]');
    expect(await whatsappLinks.count()).toBeGreaterThan(2);

    // Verifica que no exista overflow horizontal
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    // Verifica que el logotipo circular blanco y la bandera de Venezuela estén visibles en el footer
    await expect(
      page.locator('img[src*="logo-shca-circular.webp"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('footer img[alt="Bandera de Venezuela"]').first(),
    ).toBeVisible();

    // Verifica que las 8 banderas de exportación + Venezuela origen estén presentes en #exportacion
    const exportFlags = page.locator('#exportacion img[alt^="Bandera de"]');
    expect(await exportFlags.count()).toBe(9);
  });

  test("navega a /privacidad y regresa a /", async ({ page }) => {
    await page.goto("/privacidad");
    await expect(
      page.getByRole("heading", { level: 1, name: /Política de Privacidad/i }),
    ).toBeVisible();
    await page.getByRole("link", { name: /Volver al inicio/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("valida el formulario de contacto antes de enviar", async ({ page }) => {
    await page.goto("/#contacto");
    await page.getByRole("button", { name: /Enviar Solicitud/i }).click();
    await expect(page.getByText(/Ingresa tu nombre completo/i)).toBeVisible();
  });

  test("expone sitemap.xml y robots.txt", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain("/privacidad");
  });
});
