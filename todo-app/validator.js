//Assignment 1:
//  ------------- Task Management System (ToDo App Modules): Building a task manager like Todoist Requirements: Create a modular todo app with 3 separate files: i. validator.js - Input validation // TODO: Export these validation functions // 1. Validate task title (not empty, min 3 chars) function validateTitle(title) { // Your code here }
// 
// validator.js

export function validateTitle(title) {
  if (!title || title.trim().length < 3) {
    return { valid: false, message: "Title must be at least 3 characters long" };
  }
  return { valid: true };
}

export function validatePriority(priority) {
  const allowed = ["low", "medium", "high"];
  if (!allowed.includes(priority)) {
    return { valid: false, message: "Priority must be low, medium, or high" };
  }
  return { valid: true };
}

export function validateDueDate(date) {
  const due = new Date(date);
  const today = new Date();

  if (isNaN(due.getTime()) || due <= today) {
    return { valid: false, message: "Due date must be a future date" };
  }
  return { valid: true };
}
