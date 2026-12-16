// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AccessSettingsSkeleton, HeaderSkeleton, LoadingShell } from "@/components/ui/loading-skeletons";

export default function SettingsAccessLoading() {
    return (
        <LoadingShell header={<HeaderSkeleton titleWidth="w-72" />}>
            <AccessSettingsSkeleton />
        </LoadingShell>
    );
}
