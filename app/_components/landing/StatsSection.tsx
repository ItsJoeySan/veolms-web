"use client";

import { stats } from "@/app/lib/mock-data";
import { StatsSkeleton } from "../skeletons/StatsSkeleton";
import { useDelayedData } from "@/app/hooks/useDelayedData";
import type { Stat } from "@/app/lib/types";

function StatBlock({ stat }: { stat: Stat }) {
  return (
    <div className="flex flex-col gap-3 items-center md:items-start">
      <span className="text-[clamp(40px,6vw,60px)] font-[500] text-off-black-ink leading-[1] -tracking-[1.8px]">
        {stat.value}
      </span>
      <span className="text-body font-[400] text-graphite">{stat.label}</span>
    </div>
  );
}

export function StatsSection() {
  const { data, loading } = useDelayedData<Stat[]>(() => stats, 1000);

  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
      {loading ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20">
          {data?.map((stat) => (
            <StatBlock key={stat.id} stat={stat} />
          ))}
        </div>
      )}
    </section>
  );
}
