export default function MenuSkeleton() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground pb-28">
            {/* Header skeleton */}
            <div className="sticky top-0 z-40 w-full bg-transparent py-5">
                <div className="container mx-auto px-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary animate-pulse" />
                        <div className="flex flex-col gap-1.5">
                            <div className="h-4 w-24 rounded bg-secondary animate-pulse" />
                            <div className="h-2.5 w-16 rounded bg-secondary/60 animate-pulse" />
                        </div>
                    </div>
                    <div className="w-11 h-11 rounded-full bg-secondary animate-pulse" />
                </div>
            </div>

            <div className="container mx-auto px-4">
                {/* Hero skeleton */}
                <div className="mb-10 rounded-[2rem] bg-secondary/20 border border-white/5 p-8 h-52 animate-pulse" />

                {/* Search skeleton */}
                <div className="mb-6 h-[52px] rounded-2xl bg-secondary/30 animate-pulse" />

                {/* Category nav skeleton */}
                <div className="mb-8 py-2 flex gap-2 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-10 rounded-full bg-secondary animate-pulse shrink-0"
                            style={{ width: `${60 + Math.random() * 30}px` }}
                        />
                    ))}
                </div>

                {/* Card grid skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={i}
                            className="rounded-3xl overflow-hidden border border-white/5 bg-card/30"
                        >
                            <div className="h-56 bg-secondary animate-pulse" />
                            <div className="p-5 space-y-3">
                                <div className="h-4 w-3/4 rounded bg-secondary animate-pulse" />
                                <div className="h-3 w-full rounded bg-secondary/60 animate-pulse" />
                                <div className="h-3 w-2/3 rounded bg-secondary/60 animate-pulse" />
                                <div className="h-11 rounded-xl bg-secondary animate-pulse mt-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
