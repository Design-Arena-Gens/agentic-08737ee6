"use client";

import { ChangeEvent, FormEvent, useState, useTransition } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { leadFormSchema, type LeadFormInput } from "@/lib/validators";

const initialState: LeadFormInput = {
  name: "",
  email: "",
  company: "",
  phone: "",
  volume: 200,
  message: "",
};

export default function ContactForm() {
  const [formState, setFormState] = useState<LeadFormInput>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleChange(
    key: keyof LeadFormInput,
    value: string | number,
  ): void {
    setFormState((prev) => ({
      ...prev,
      [key]: value,
    }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[key];
      return newErrors;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);

    const parsed = leadFormSchema.safeParse({
      ...formState,
      volume: Number(formState.volume),
    });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors(
        Object.fromEntries(
          Object.entries(fieldErrors).map(([field, messages]) => [
            field,
            messages?.[0] ?? "Invalid value",
          ]),
        ),
      );
      return;
    }

    setErrors({});

    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(parsed.data),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error ?? "Failed to submit form");
        }

        setSuccess(
          "Thanks! A partner specialist will reach out within one business day.",
        );
        setFormState(initialState);
      } catch (error) {
        setErrors({
          global:
            error instanceof Error
              ? error.message
              : "We could not send your message. Try again in a moment.",
        });
      }
    });
  }

  return (
    <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Full name"
          value={formState.name}
          onChange={(value) => handleChange("name", value)}
          error={errors.name}
          placeholder="Jordan Blake"
        />
        <FormField
          label="Work email"
          type="email"
          value={formState.email}
          onChange={(value) => handleChange("email", value)}
          error={errors.email}
          placeholder="you@company.com"
        />
        <FormField
          label="Company"
          value={formState.company}
          onChange={(value) => handleChange("company", value)}
          error={errors.company}
          placeholder="Acme Services"
        />
        <FormField
          label="Phone number"
          value={formState.phone}
          onChange={(value) => handleChange("phone", value)}
          error={errors.phone}
          placeholder="+1 (555) 123-4567"
        />
        <FormField
          label="Monthly call volume"
          type="number"
          value={formState.volume}
          onChange={(value) => handleChange("volume", Number(value))}
          error={errors.volume}
          placeholder="500"
          min={100}
        />
      </div>
      <FormField
        label="Tell us about your goals"
        as="textarea"
        rows={4}
        value={formState.message}
        onChange={(value) => handleChange("message", value)}
        error={errors.message}
        placeholder="Share who you sell to, systems we should connect with, and how many agents you need."
      />

      {errors.global && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {errors.global}
        </p>
      )}
      {success && (
        <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-lg transition hover:bg-brand.dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          "Book your build session"
        )}
      </button>
    </form>
  );
}

type FormFieldProps = {
  label: string;
  value: string | number;
  placeholder?: string;
  error?: string;
  as?: "input" | "textarea";
  type?: string;
  rows?: number;
  min?: number;
  onChange: (value: string) => void;
};

function FormField({
  label,
  value,
  placeholder,
  error,
  as = "input",
  type = "text",
  rows = 3,
  min,
  onChange,
}: FormFieldProps) {
  const fieldId = label.toLowerCase().replace(/\s+/g, "-");
  const Component = as === "textarea" ? "textarea" : "input";

  return (
    <label className="space-y-2 text-sm font-medium text-slate-700" htmlFor={fieldId}>
      <span>{label}</span>
      <Component
        id={fieldId}
        value={value}
        placeholder={placeholder}
        onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
          onChange(event.target.value)
        }
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none ring-brand/30 transition focus:border-brand focus:ring-4"
        {...(as === "textarea" ? { rows } : { type, min })}
      />
      {error && <span className="block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}
