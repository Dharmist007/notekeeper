export interface SubjectsDataType {
  name: string;
  notesCount?: number;
  id: string;
  description?: string;
}
export interface Subject {
  id: string;
  name: string;
  description?: string;
  color?: string;
  notesCount: number;
  chaptersCount: number;
  createdAt: string;
}
