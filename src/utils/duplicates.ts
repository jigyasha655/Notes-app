import type { Note } from '../types';

export const checkDuplicateTitle = (notes: Note[], title: string, category: string, excludeId?: number): boolean => {
  return notes.some(
    (note) => note.title === title && note.category === category && note.id !== excludeId
  );
};

export const getDuplicateCount = (notes: Note[], title: string, category: string, excludeId?: number): number => {
  return notes.filter(
    (note) => note.title === title && note.category === category && note.id !== excludeId
  ).length;
};

export const generateUniqueTitle = (notes: Note[], title: string, category: string, excludeId?: number): string => {
  if (!checkDuplicateTitle(notes, title, category, excludeId)) {
    return title;
  }

  let counter = 1;
  let newTitle = `${title} (${counter})`;
  
  while (checkDuplicateTitle(notes, newTitle, category, excludeId)) {
    counter++;
    newTitle = `${title} (${counter})`;
  }
  
  return newTitle;
};

