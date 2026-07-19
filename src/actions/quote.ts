"use server";

import { headers } from "next/headers";
import { quoteFormSchema } from "@/lib/validations";
import { sendQuoteRequestEmail } from "@/lib/email";
import { getProductBySlug } from "@/lib/products";

export type QuoteFormState = {
  status: "idle" | "success" | "error";
  fieldErrors?: Partial<Record<string, string>>;
  message?: string;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const submissionLog = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const timestamps = (submissionLog.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  submissionLog.set(key, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

export async function submitQuoteRequest(
  _prevState: QuoteFormState,
  formData: FormData
): Promise<QuoteFormState> {
  const raw = {
    name: formData.get("name")?.toString() ?? "",
    phone: formData.get("phone")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    product: formData.get("product")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
    company: formData.get("company")?.toString() ?? "",
  };

  if (raw.company) {
    // Honeypot triggered — silently report success to avoid tipping off bots.
    return { status: "success" };
  }

  const parsed = quoteFormSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString();
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", fieldErrors };
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return { status: "error", message: "rate_limited" };
  }

  try {
    const { name, phone, email, product: productSlug, message } = parsed.data;
    const product = productSlug ? getProductBySlug(productSlug) : undefined;
    await sendQuoteRequestEmail({
      name,
      phone,
      email,
      message,
      product: product ? product.name.vi : productSlug,
    });
    return { status: "success" };
  } catch (error) {
    console.error("[quote-form] failed to send email", error);
    return { status: "error", message: "send_failed" };
  }
}
