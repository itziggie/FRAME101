export type AnalyticsEvent = {
  name: string;
  props?: Record<string, string | number | boolean | null | undefined>;
};

export interface AnalyticsPort {
  track(event: AnalyticsEvent): void;
}

export class ConsoleAnalytics implements AnalyticsPort {
  track(event: AnalyticsEvent) {
    if (process.env.NODE_ENV === "development") {
      console.info("[analytics]", event.name, event.props ?? {});
    }
  }
}

export const analytics: AnalyticsPort = new ConsoleAnalytics();
