import { ValidationError } from '../types/todo.js';

export function validateTitle(title: any): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (title === undefined || title === null) {
    errors.push({ field: 'title', message: 'Title is required' });
    return errors;
  }
  
  if (typeof title !== 'string') {
    errors.push({ field: 'title', message: 'Title must be a string' });
    return errors;
  }
  
  if (title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title cannot be empty' });
    return errors;
  }
  
  return errors;
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}