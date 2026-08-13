export type Money = { amount: number; currency: string };

export type PaymentKind = "deposit" | "balance" | "full";

export type PaymentEvent =
  | { type: "payment_succeeded"; providerRef: string; bookingId: string }
  | { type: "payment_failed"; providerRef: string; bookingId: string };

export interface PaymentPort {
  createCheckout(input: {
    bookingId: string;
    kind: PaymentKind;
    money: Money;
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ redirectUrl: string; providerRef: string }>;
  refund(input: { providerRef: string; money?: Money }): Promise<void>;
  parseWebhook(headers: Headers, rawBody: string): Promise<PaymentEvent>;
}

export class NoopPaymentPort implements PaymentPort {
  async createCheckout(): Promise<{ redirectUrl: string; providerRef: string }> {
    throw new Error("PAYMENT_NOT_ENABLED");
  }

  async refund(): Promise<void> {
    throw new Error("PAYMENT_NOT_ENABLED");
  }

  async parseWebhook(): Promise<PaymentEvent> {
    throw new Error("PAYMENT_NOT_ENABLED");
  }
}

export const paymentPort: PaymentPort = new NoopPaymentPort();
