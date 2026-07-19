"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  CheckCircle,
  WarningCircle,
  PaperPlaneTilt,
} from "@phosphor-icons/react";
import { submitQuoteRequest, type QuoteFormState } from "@/actions/quote";
import { getAllProducts } from "@/lib/products";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/lib/button-styles";

const initialState: QuoteFormState = { status: "idle" };

export function QuoteForm({ defaultProductSlug }: { defaultProductSlug?: string }) {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const lang = locale === "en" ? "en" : "vi";
  const products = getAllProducts();
  const formId = useId();
  const feedbackRef = useRef<HTMLDivElement>(null);

  const [state, formAction, pending] = useActionState(
    submitQuoteRequest,
    initialState
  );

  useEffect(() => {
    if (state.status === "success" || state.status === "error") {
      feedbackRef.current?.focus();
    }
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div
        ref={feedbackRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-success/30 bg-success/10 p-8 text-center outline-none"
      >
        <CheckCircle size={40} weight="fill" className="mx-auto text-success" />
        <h3 className="mt-4 font-display text-xl text-primary">
          {t("formSuccessTitle")}
        </h3>
        <p className="mt-2 text-muted">{t("formSuccessBody")}</p>
      </div>
    );
  }

  const fieldError = (field: string) => state.fieldErrors?.[field];

  return (
    <form action={formAction} noValidate className="space-y-5">
      {/* Honeypot field — hidden from sighted users, left blank by humans */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.status === "error" && state.message && (
        <div
          ref={feedbackRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-error/30 bg-error/10 p-4 text-sm text-error outline-none"
        >
          <WarningCircle size={20} weight="fill" className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">{t("formErrorTitle")}</p>
            <p>{t("formErrorBody")}</p>
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${formId}-name`} className="text-sm font-medium text-primary">
          {t("formName")}
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          type="text"
          required
          placeholder={t("formNamePlaceholder")}
          aria-invalid={!!fieldError("name")}
          aria-describedby={fieldError("name") ? `${formId}-name-error` : undefined}
          className={cn(
            "mt-1.5 min-h-11 w-full rounded-lg border bg-surface-raised px-4 text-primary placeholder:text-muted/70",
            fieldError("name") ? "border-error" : "border-border-strong"
          )}
        />
        {fieldError("name") && (
          <p id={`${formId}-name-error`} className="mt-1 text-xs text-error">
            {t("formRequired")}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-phone`} className="text-sm font-medium text-primary">
            {t("formPhone")}
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            required
            placeholder={t("formPhonePlaceholder")}
            aria-invalid={!!fieldError("phone")}
            aria-describedby={fieldError("phone") ? `${formId}-phone-error` : undefined}
            className={cn(
              "mt-1.5 min-h-11 w-full rounded-lg border bg-surface-raised px-4 text-primary placeholder:text-muted/70",
              fieldError("phone") ? "border-error" : "border-border-strong"
            )}
          />
          {fieldError("phone") && (
            <p id={`${formId}-phone-error`} className="mt-1 text-xs text-error">
              {t("formInvalidPhone")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="text-sm font-medium text-primary">
            {t("formEmail")}
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            placeholder={t("formEmailPlaceholder")}
            aria-invalid={!!fieldError("email")}
            aria-describedby={fieldError("email") ? `${formId}-email-error` : undefined}
            className={cn(
              "mt-1.5 min-h-11 w-full rounded-lg border bg-surface-raised px-4 text-primary placeholder:text-muted/70",
              fieldError("email") ? "border-error" : "border-border-strong"
            )}
          />
          {fieldError("email") && (
            <p id={`${formId}-email-error`} className="mt-1 text-xs text-error">
              {t("formInvalidEmail")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-product`} className="text-sm font-medium text-primary">
          {t("formProduct")}
        </label>
        <select
          id={`${formId}-product`}
          name="product"
          defaultValue={defaultProductSlug ?? ""}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-border-strong bg-surface-raised px-4 text-primary"
        >
          <option value="">{t("formProductNone")}</option>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className="text-sm font-medium text-primary">
          {t("formMessage")}
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          rows={4}
          placeholder={t("formMessagePlaceholder")}
          aria-invalid={!!fieldError("message")}
          aria-describedby={fieldError("message") ? `${formId}-message-error` : undefined}
          className={cn(
            "mt-1.5 w-full rounded-lg border bg-surface-raised px-4 py-3 text-primary placeholder:text-muted/70",
            fieldError("message") ? "border-error" : "border-border-strong"
          )}
        />
        {fieldError("message") && (
          <p id={`${formId}-message-error`} className="mt-1 text-xs text-error">
            {t("formTooShort", { min: 5 })}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className={buttonStyles("primary", "lg", "w-full")}
      >
        <PaperPlaneTilt size={18} weight="fill" />
        {pending ? t("formSubmitting") : t("formSubmit")}
      </button>
    </form>
  );
}
