export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Problem {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  createdAt: Date;
  solutions?: string[];
}