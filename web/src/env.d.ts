declare module "*?raw" {
  const content: string;
  export default content;
}

type DesktopTrustStatus =
  | { state: "checking" }
  | { state: "trusted"; detail?: string }
  | { state: "failed"; detail: string };

interface Window {
  acrylDesktop?: {
    setAgentAccess(enabled: boolean): Promise<{ agentAccess: boolean; isolation: { mode: "microvm" | "process"; reason?: string } }>;
    getTrustStatus?: () => Promise<DesktopTrustStatus>;
    retryTrust?: () => Promise<DesktopTrustStatus>;
    onTrustStatus?: (callback: (status: DesktopTrustStatus) => void) => void;
  };
}
