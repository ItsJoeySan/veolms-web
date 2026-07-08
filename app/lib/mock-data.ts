import type { Course, Feature, Stat } from "./types";

export const features: Feature[] = [
  {
    id: "1",
    title: "On-demand courses",
    description:
      "Access 50+ technology courses updated monthly. Learn at your own pace, from any device.",
    icon: "COURSES",
  },
  {
    id: "2",
    title: "Expert instructors",
    description:
      "Learn from active industry professionals who share real-world experience from the field.",
    icon: "EXPERTS",
  },
  {
    id: "3",
    title: "Practical certifications",
    description:
      "Earn certificates by completing courses with hands-on projects that prove your skills.",
    icon: "CERTS",
  },
];

export const stats: Stat[] = [
  {
    id: "1",
    value: "50+",
    label: "Available Courses",
  },
  {
    id: "2",
    value: "10K+",
    label: "Active Students",
  },
  {
    id: "3",
    value: "95%",
    label: "Satisfaction",
  },
  {
    id: "4",
    value: "30+",
    label: "Instructors",
  },
];

export const featuredCourses: Course[] = [
  {
    id: "1",
    title: "React from Zero to Advanced",
    instructor: "Carlos Mendez",
    description:
      "Master React with hooks, context API, Suspense, and Server Components.",
    thumbnail: "",
    lessons: 24,
    duration: "18h 30m",
    price: 0,
    category: "Frontend",
    rating: 4.8,
    students: 2340,
  },
  {
    id: "2",
    title: "JavaScript: The Complete Language",
    instructor: "Ana Torres",
    description:
      "From fundamentals to advanced patterns. Closures, prototypes, async, and more.",
    thumbnail: "",
    lessons: 32,
    duration: "22h 15m",
    price: 0,
    category: "Fundamentos",
    rating: 4.9,
    students: 4560,
  },
  {
    id: "3",
    title: "Node.js: Scalable APIs",
    instructor: "Miguel Angel Ruiz",
    description:
      "Build REST and GraphQL APIs with Node.js, Express, Prisma, and modern databases.",
    thumbnail: "",
    lessons: 28,
    duration: "20h 45m",
    price: 0,
    category: "Backend",
    rating: 4.7,
    students: 1890,
  },
];

export function getCourseById(id: string): Course | undefined {
  return featuredCourses.find((c) => c.id === id);
}
