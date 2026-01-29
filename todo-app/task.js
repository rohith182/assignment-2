//ii. task.js - Task operations // TODO: Import validator functions // import { ... } from './validator.js'; const tasks = []; // 1. Add new task function addTask(title, priority, dueDate) { // Validate using imported functions // If valid, add to tasks array // Return success/error message } // 2. Get all tasks function getAllTasks() { // Return all tasks } // 3. Mark task as complete function completeTask(taskId) { // Find task and mark as complete } // Export functions


// task.js
import { validateTitle, validatePriority, validateDueDate } from "./validator.js";

let tasks = [];
let idCounter = 1;

export function addTask(title, priority, dueDate) {
  const titleCheck = validateTitle(title);
  if (!titleCheck.valid) return titleCheck.message;

  const priorityCheck = validatePriority(priority);
  if (!priorityCheck.valid) return priorityCheck.message;

  const dateCheck = validateDueDate(dueDate);
  if (!dateCheck.valid) return dateCheck.message;

  const task = {
    id: idCounter++,
    title,
    priority,
    dueDate,
    completed: false
  };

  tasks.push(task);
  return "Task added successfully";
}

export function getAllTasks() {
  return tasks;
}

export function completeTask(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return "Task not found";

  task.completed = true;
  return "Task marked as completed";
}
