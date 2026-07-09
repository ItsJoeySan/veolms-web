"use client";

import { featuredCourses } from "@/app/lib/mock-data";
import { CourseCardSkeleton } from "../skeletons/CourseCardSkeleton";
import { SectionHeading } from "../primitives/SectionHeading";
import { useDelayedData } from "@/app/hooks/useDelayedData";
import type { Course } from "@/app/lib/types";

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="bg-periwinkle-wash rounded-[28px] p-10 flex flex-col gap-6 group cursor-pointer">
      <div className="w-full aspect-video bg-lavender-border/40 rounded-2xl flex items-center justify-center overflow-hidden">
        <span className="text-caption font-[500] text-graphite uppercase tracking-[0.1em]">
          {course.category}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-heading font-[500] text-midnight-ink leading-[1.14] -tracking-[0.56px] group-hover:text-graphite transition-colors">
          {course.title}
        </h3>
        <span className="text-body-sm font-[400] text-graphite">
          {course.instructor}
        </span>
        <div className="flex items-center gap-4 text-caption font-[400] text-deep-violet">
          <span>{course.lessons} lessons</span>
          <span className="w-px h-3 bg-lavender-border" />
          <span>{course.duration}</span>
        </div>
      </div>
    </article>
  );
}

export function CoursePreviewSection() {
  const { data, loading } = useDelayedData<Course[]>(
    () => featuredCourses,
    1200
  );

  return (
    <section
      id="courses"
      className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24"
    >
      <SectionHeading
        label="Featured courses"
        heading="Explore our most popular courses"
        paragraph="A curated selection of top-rated courses in highest demand among our students."
        className="mb-16"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))
          : data?.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
      </div>
    </section>
  );
}
