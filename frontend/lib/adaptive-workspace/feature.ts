// free signals: https://194-242-56-10.sslip.io/m/gh
import type { SystemConfig } from "@/service/types/broker";

export function isAdaptiveWorkspaceEnabled(
    config: Pick<SystemConfig, "features"> | null | undefined
): boolean {
    return Boolean(config?.features?.adaptive_workspace);
}
