export interface Profile {
  id: number;
  name: string;
  headline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  linkedin_url: string | null;
  cv_path: string | null;
  cv_url?: string | null;
  profile_image: string | null;
  profile_image_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  features: string[] | null;
  technologies: string[];
  image: string | null;
  image_url?: string | null;
  github_url: string | null;
  demo_url: string | null;
  featured: boolean;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Experience {
  id: number;
  type: "education" | "experience";
  title: string;
  organization: string;
  description: string;
  start_date: string;
  end_date: string | null;
  is_current?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
  updated_at?: string;
}

export interface DashboardStats {
  total_projects: number;
  featured_projects: number;
  total_messages: number;
  unread_messages: number;
  total_skills: number;
  total_experiences: number;
  has_cv: boolean;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
}
