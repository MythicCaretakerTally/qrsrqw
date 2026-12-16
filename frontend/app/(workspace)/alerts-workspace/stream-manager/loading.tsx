// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { StatGridSkeleton, TableSkeleton } from "@/components/ui/loading-skeletons";

export default function StreamManagerLoading() {
    return (
        <>
            <StatGridSkeleton count={3} />
            <TableSkeleton columns={4} rows={5} />
        </>
    );
}
