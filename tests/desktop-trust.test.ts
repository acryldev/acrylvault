import { describe, expect, it } from "vitest";

import { TrustController, trustCardView } from "../apps/desktop/plugins/desktop-shell/trust-view.ts";

describe("desktop local certificate trust state", () => {
  it("starts checking, shows a failed attempt in Settings with Retry, and hides the card when trusted", async () => {
    const results = [
      { trusted: false, detail: "The macOS keychain did not accept the local certificate. Choose Retry to try again." },
      { trusted: true, detail: "added to the login keychain" },
    ];
    let calls = 0;
    const seen: string[] = [];
    const controller = new TrustController(
      async () => {
        calls += 1;
        return results[calls - 1]!;
      },
      (state) => seen.push(state.state),
    );
    expect(controller.state).toEqual({ state: "checking" });
    expect(trustCardView(controller.state).visible).toBe(false);

    const failed = await controller.start();
    expect(failed.state).toBe("failed");
    const failedView = trustCardView(failed);
    expect(failedView).toMatchObject({
      visible: true,
      title: "Local certificate is not trusted yet",
      body: "The macOS keychain did not accept the local certificate. Choose Retry to try again.",
      retry: true,
    });

    const retried = await controller.retry();
    expect(calls).toBe(2);
    expect(retried).toEqual({ state: "trusted", detail: "added to the login keychain" });
    expect(trustCardView(retried)).toMatchObject({ visible: false, retry: false });
    expect(seen).toEqual(["checking", "failed", "checking", "trusted"]);
  });

  it("does not run again from start when already trusted, but retry forces a new attempt", async () => {
    let calls = 0;
    const controller = new TrustController(async () => {
      calls += 1;
      return { trusted: true, detail: `attempt ${calls}` };
    });
    await controller.start();
    await controller.start();
    expect(calls).toBe(1);
    await controller.retry();
    expect(calls).toBe(2);
  });

  it("shares an in-flight attempt and turns a thrown error into a failed state with Retry", async () => {
    let calls = 0;
    let release: ((value: { trusted: boolean; detail: string }) => void) | undefined;
    const pending = new TrustController(() => {
      calls += 1;
      return new Promise((resolve) => {
        release = resolve;
      });
    });
    const a = pending.start();
    const b = pending.retry();
    expect(calls).toBe(1);
    expect(a).toBe(b);
    release!({ trusted: false, detail: "denied" });
    expect((await a).state).toBe("failed");

    const thrown = new TrustController(async () => {
      throw new Error("keychain unavailable");
    });
    const state = await thrown.start();
    expect(state.state).toBe("failed");
    expect(state.state === "failed" ? state.detail : "").toContain("keychain unavailable");
    expect(trustCardView(state).retry).toBe(true);
  });
});
