"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  LEAD_SERVICE_LABELS,
  LEAD_SERVICE_TYPES,
  createLeadSchema,
  type CreateLeadFormValues,
} from "@/lib/validation/lead-schema";
import {
  submitLeadAction,
  type SubmitLeadActionState,
} from "@/modules/leads/presentation/actions/submit-lead-action";

export function ContactForm() {
  const [serverState, setServerState] = useState<SubmitLeadActionState | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateLeadFormValues>({
    resolver: zodResolver(createLeadSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      serviceType: "venta_material",
      message: "",
      acceptPrivacy: false as unknown as true,
      website: "",
    },
  });

  const onSubmit = (values: CreateLeadFormValues) => {
    setServerState(null);
    startTransition(async () => {
      const result = await submitLeadAction(values);
      setServerState(result);

      if (!result.success && result.fieldErrors) {
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          if (message) {
            setError(field as keyof CreateLeadFormValues, {
              type: "server",
              message,
            });
          }
        }
        return;
      }

      if (result.success) {
        reset({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          serviceType: "venta_material",
          message: "",
          acceptPrivacy: false as unknown as true,
          website: "",
        });
      }
    });
  };

  if (serverState?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-white/25 bg-white p-6 text-[#0B2545] shadow-md"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B2545]">
              Solicitud enviada con éxito
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {serverState.message}
            </p>
            <Button
              type="button"
              variant="navy"
              size="sm"
              className="mt-5"
              onClick={() => setServerState(null)}
            >
              Enviar otra solicitud
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Campo honeypot anti-spam oculto visualmente */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Sitio web</label>
        <input
          id="website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverState && !serverState.success && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-white/95 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverState.message}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName" className="text-white">
            Nombre completo *
          </Label>
          <Input
            id="fullName"
            placeholder="Ej. Carlos Mendoza"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-semibold text-white">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="company" className="text-white">
            Empresa (opcional)
          </Label>
          <Input
            id="company"
            placeholder="Nombre de tu empresa"
            aria-invalid={Boolean(errors.company)}
            className="mt-1.5"
            {...register("company")}
          />
          {errors.company && (
            <p className="mt-1 text-xs font-semibold text-white">{errors.company.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="email" className="text-white">
            Correo electrónico *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="correo@empresa.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-semibold text-white">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="text-white">
            Teléfono / WhatsApp *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+58 412 000 0000"
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-semibold text-white">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="serviceType" className="text-white">
          Tipo de solicitud *
        </Label>
        <select
          id="serviceType"
          aria-invalid={Boolean(errors.serviceType)}
          className="mt-1.5 flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2545]"
          {...register("serviceType")}
        >
          {LEAD_SERVICE_TYPES.map((value) => (
            <option key={value} value={value}>
              {LEAD_SERVICE_LABELS[value]}
            </option>
          ))}
        </select>
        {errors.serviceType && (
          <p className="mt-1 text-xs font-semibold text-white">
            {errors.serviceType.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="message" className="text-white">
          Detalle de la solicitud *
        </Label>
        <Textarea
          id="message"
          placeholder="Indícanos el tipo de metal, volumen estimado, ubicación o requerimientos de exportación..."
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-semibold text-white">{errors.message.message}</p>
        )}
      </div>

      <div className="pt-1">
        <div className="flex items-start gap-2.5">
          <Controller
            name="acceptPrivacy"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="acceptPrivacy"
                checked={field.value === true}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                aria-invalid={Boolean(errors.acceptPrivacy)}
                className="mt-0.5"
              />
            )}
          />
          <Label
            htmlFor="acceptPrivacy"
            className="cursor-pointer text-xs leading-relaxed font-medium text-white/95"
          >
            Acepto la{" "}
            <Link href="/privacidad" className="font-bold underline hover:text-[#0B2545]">
              Política de Privacidad
            </Link>{" "}
            para el tratamiento de mis datos de contacto comercial.
          </Label>
        </div>
        {errors.acceptPrivacy && (
          <p className="mt-1 text-xs font-semibold text-white">
            {errors.acceptPrivacy.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="navy"
        size="lg"
        disabled={isPending}
        className="w-full"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando solicitud...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Enviar Solicitud
          </>
        )}
      </Button>
    </form>
  );
}
