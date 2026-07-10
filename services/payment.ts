import type { Service } from "@/config/coach.config";

export type PaymentMethod = "card" | "court";

export type PaymentRequest = {
  service: Service;
  dateISO: string;
  time: string;
  method: PaymentMethod;
};

export type PaymentResult = {
  ok: true;
  transactionId: string;
};

export const processPayment = async (request: PaymentRequest): Promise<PaymentResult> => {
  // MOCK PAYMENT - replace with Stripe integration.
  await new Promise((resolve) => window.setTimeout(resolve, request.method === "court" ? 900 : 1750));

  return {
    ok: true,
    transactionId: `mock_${request.service.id}_${request.dateISO.replaceAll("-", "")}_${request.time.replace(":", "")}`
  };
};
