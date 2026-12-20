import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { main } from "../src/cli.js";

const cleanup: string[] = [];
afterEach(() => {
  for (const dir of cleanup.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function collect() {
  const out: string[] = [];
  const err: string[] = [];
  return { out, err, io: { out: (line: string) => out.push(line), err: (line: string) => err.push(line) } };
}

describe("the CLI up and uninstall commands", () => {
  it("installs against a throwaway home without services and removes it again", async () => {
    const root = mkdtempSync(join(tmpdir(), "acrylvault-cli-up-"));
    cleanup.push(root);
    const home = join(root, "state");
    const up = collect();
    const code = await main(
      [
        "up",
        "--home",
        home,
        "--instance",
        "acrylvault-cli-test",
        "--no-tailscale",
        "--service-mode",
        "none",
        "--vault-port",
        "28133",
        "--broker-port",
        "28134",
      ],
      up.io,
    );
    expect(code).toBe(0);
    expect(up.out.join("\n")).toContain("acrylvault is ready.");
    expect(existsSync(join(home, "vault", "setup.json"))).toBe(true);
    expect(existsSync(join(home, "broker", "keys.json"))).toBe(true);
    const uninstall = collect();
    const removed = await main(["uninstall", "--home", home, "--instance", "acrylvault-cli-test", "--service-mode", "none"], uninstall.io);
    expect(removed).toBe(0);
    expect(uninstall.out.join("\n")).toContain("acrylvault uninstalled.");
    expect(existsSync(home)).toBe(false);
  });
});
