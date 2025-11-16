import type { Note } from '../types';

const STORAGE_KEY = 'notes-app-data';

export const loadNotesFromStorage = (): Note[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading notes from localStorage:', error);
  }
  return [];
};

export const saveNotesToStorage = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving notes to localStorage:', error);
  }
};

export const loadInitialNotes = async (): Promise<Note[]> => {
  try {
    const response = await fetch('/notes.json');
    if (!response.ok) {
      throw new Error('Failed to load initial notes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading initial notes:', error);
    return [];
  }
};

