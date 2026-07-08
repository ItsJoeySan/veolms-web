"use client";

import { features } from "@/app/lib/mock-data";
import { FeatureCardSkeleton } from "../skeletons/FeatureCardSkeleton";
import { useDelayedData } from "@/app/hooks/useDelayedData";
import type { Feature } from "@/app/lib/types";

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article className="bg-pure-white rounded-[28px] p-10 flex flex-col gap-6">
      <span className="text-eyebrow font-[500] text-graphite uppercase tracking-[0.1em]">
        {feature.icon}
      </span>
      <h3 className="text-heading font-[500] text-off-black-ink leading-[1.14] -tracking-[0.56px]">
        {feature.title}
      </h3>
      <p className="text-body font-[400] text-graphite leading-[1.5]">
        {feature.description}
      </p>
    </article>
  );
}

export function FeatureCardsGrid() {
  const { data, loading } = useDelayedData<Feature[]>(() => features, 1000);

  return (
    <section
      id="features"
      className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <FeatureCardSkeleton key={i} />
            ))
          : data?.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
      </div>
    </section>
  );
}
