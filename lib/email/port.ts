export interface EmailPort {
  send(template: string, to: string, data: Record<string, unknown>): Promise<void>;
}

export class NoopEmailPort implements EmailPort {
  async send(template: string, to: string) {
    if (process.env.NODE_ENV === "development") {
      console.info("[email]", template, to);
    }
  }
}

export const emailPort: EmailPort = new NoopEmailPort();
