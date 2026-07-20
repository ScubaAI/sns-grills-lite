declare global {
  interface Window {
    Cal?: {
      (action: string, ...args: unknown[]): void;
      init: (config: { origin: string }) => void;
      inline: (config: {
        elementOrSelector: HTMLElement | string;
        calLink: string;
        layout: string;
        config: Record<string, unknown>;
        theme: string;
      }) => void;
      on: (config: {
        action: string;
        callback: (event: unknown) => void;
      }) => void;
    };
  }
}

export {};
