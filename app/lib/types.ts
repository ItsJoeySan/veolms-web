export interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  lessons: number;
  duration: string;
  price: number;
  category: string;
  rating: number;
  students: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}
