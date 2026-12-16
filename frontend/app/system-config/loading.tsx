// free signals: https://194-242-56-10.sslip.io/m/gh
import { HeaderSkeleton, LoadingShell, SystemConfigSkeleton } from "@/components/ui/loading-skeletons";

export default function SystemConfigLoading() {
    return (
        <LoadingShell header={<HeaderSkeleton titleWidth="w-80" />}>
            <SystemConfigSkeleton />
        </LoadingShell>
    );
}
