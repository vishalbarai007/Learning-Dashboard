export interface CourseModule {
  title: string;
  progress: number;
}

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
  modules?: CourseModule[];
}
