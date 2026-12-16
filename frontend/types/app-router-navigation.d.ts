// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ReadonlyURLSearchParams } from "next/navigation";

// The Pages Router hosts only API handlers. All components use the App Router,
// where these hooks are available without waiting for a legacy router.
declare module "next/navigation" {
    export function usePathname(): string;
    export function useSearchParams(): ReadonlyURLSearchParams;
}
