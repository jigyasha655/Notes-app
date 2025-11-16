export interface Note {
  id: number;
  title: string;
  description: string;
  category: string;
  createdAt: string;
}

export type Category = 'All Notes' | 'Work' | 'Personal' | 'Ideas';

