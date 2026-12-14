import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/modules/leads/presentation/components/contact-form";

const submitLeadActionMock = vi.fn();

vi.mock("@/modules/leads/presentation/actions/submit-lead-action", () => ({
  submitLeadAction: (...args: unknown[]) => submitLeadActionMock(...args),
}));

describe("ContactForm", () => {
  beforeEach(() => {
    submitLeadActionMock.mockReset();
  });

  it("muestra errores de validación en español cuando se envía vacío", async () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: /enviar solicitud/i }));

    expect(
      await screen.findByText(/ingresa tu nombre completo/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/ingresa un correo electrónico válido/i)).toBeInTheDocument();
    expect(submitLeadActionMock).not.toHaveBeenCalled();
  });

  it("envía datos válidos a submitLeadAction y muestra el estado de éxito", async () => {
    submitLeadActionMock.mockResolvedValue({
      success: true,
      message: "¡Gracias! Tu solicitud fue registrada correctamente.",
    });

    render(<ContactForm />);

    fireEvent.input(screen.getByLabelText(/nombre completo/i), {
      target: { value: "Luis Navarro" },
    });
    fireEvent.input(screen.getByLabelText(/empresa/i), {
      target: { value: "Aceros del Sur" },
    });
    fireEvent.input(screen.getByLabelText(/correo electrónico/i), {
      target: { value: "luis@aceros.com" },
    });
    fireEvent.input(screen.getByLabelText(/teléfono \/ whatsapp/i), {
      target: { value: "+58 412 123 4567" },
    });
    fireEvent.change(screen.getByLabelText(/tipo de solicitud/i), {
      target: { value: "compra_exportacion" },
    });
    fireEvent.input(screen.getByLabelText(/detalle de la solicitud/i), {
      target: { value: "Necesitamos cotización para contenedor de cobre y latón." },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /enviar solicitud/i }));

    await waitFor(() => {
      expect(submitLeadActionMock).toHaveBeenCalledTimes(1);
    });

    expect(await screen.findByText(/solicitud enviada con éxito/i)).toBeInTheDocument();
  });
});
