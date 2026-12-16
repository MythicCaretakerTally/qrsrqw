// free signals: https://194-242-56-10.sslip.io/m/gh
import { DataTestSkeleton, HeaderSkeleton, LoadingShell } from "@/components/ui/loading-skeletons";

export default function BrokerDataTestLoading() {
    return (
        <LoadingShell header={<HeaderSkeleton action titleWidth="w-96" />}>
            <DataTestSkeleton />
        </LoadingShell>
    );
}
