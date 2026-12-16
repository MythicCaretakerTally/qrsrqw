// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { HeaderSkeleton, LoadingShell, WatchlistsSkeleton } from "@/components/ui/loading-skeletons";

export default function WatchlistsLoading() {
    return (
        <LoadingShell
            header={
                <HeaderSkeleton
                    descriptionWidth="w-full max-w-xl"
                    titleWidth="w-48"
                />
            }
        >
            <WatchlistsSkeleton />
        </LoadingShell>
    );
}
