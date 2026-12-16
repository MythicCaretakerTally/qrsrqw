// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { FormSkeleton, HeaderSkeleton, LoadingShell } from "@/components/ui/loading-skeletons";

export default function NewBrokerLoading() {
    return (
        <LoadingShell header={<HeaderSkeleton action titleWidth="w-96" />}>
            <FormSkeleton fields={8} />
        </LoadingShell>
    );
}
