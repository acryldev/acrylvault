/**
 * Local CA trust state for the desktop shell: the initial attempt runs at start,
 * a failed attempt is shown in Settings with Retry, and a trusted result hides
 * the card. Kept free of Electron and fs so it can be tested directly.
 */

export interface TrustAttemptResult {
  readonly trusted: boolean;
  readonly detail: string;
}

export type TrustState =
  | { readonly state: "checking" }
  | { readonly state: "trusted"; readonly detail: string }
  | { readonly state: "failed"; readonly detail: string };

export interface TrustCardView {
  readonly visible: boolean;
  readonly title: string;
  readonly body: string;
  readonly retry: boolean;
}

export function trustCardView(state: TrustState): TrustCardView {
  if (state.state !== "failed") return { visible: false, title: "", body: "", retry: false };
  return {
    visible: true,
    title: "Local certificate is not trusted yet",
    body: state.detail,
    retry: true,
  };
}

export class TrustController {
  private current: TrustState = { state: "checking" };
  private inflight: Promise<TrustState> | undefined;
  private readonly attempt: () => Promise<TrustAttemptResult>;
  private readonly onChange: ((state: TrustState) => void) | undefined;

  constructor(attempt: () => Promise<TrustAttemptResult>, onChange?: (state: TrustState) => void) {
    this.attempt = attempt;
    this.onChange = onChange;
  }

  get state(): TrustState {
    return this.current;
  }

  /** Run the initial check. A trusted state is not attempted again unless retry(). */
  start(): Promise<TrustState> {
    return this.run(false);
  }

  /** Explicit user retry from Settings: always attempts the OS trust step again. */
  retry(): Promise<TrustState> {
    return this.run(true);
  }

  private set(next: TrustState): void {
    this.current = next;
    this.onChange?.(next);
  }

  private run(force: boolean): Promise<TrustState> {
    if (this.inflight !== undefined) return this.inflight;
    if (!force && this.current.state === "trusted") return Promise.resolve(this.current);
    this.set({ state: "checking" });
    this.inflight = this.attempt()
      .then((result): TrustState => (result.trusted ? { state: "trusted", detail: result.detail } : { state: "failed", detail: result.detail }))
      .catch((error: unknown): TrustState => ({
        state: "failed",
        detail: `The local certificate could not be trusted automatically (${error instanceof Error ? error.message : String(error)}). Choose Retry to try again.`,
      }))
      .then((next) => {
        this.set(next);
        return next;
      })
      .finally(() => {
        this.inflight = undefined;
      });
    return this.inflight;
  }
}
