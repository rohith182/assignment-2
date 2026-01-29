//iii. app.js - Main application // TODO: Import task functions // import { ... } from './task.js'; // Test your module system // 1. Add some tasks // 2. Display all tasks // 3. Complete a task // 4. Display all tasks again

// app.js
import { addTask, getAllTasks, completeTask } from "./task.js";

console.log(addTask("Learn JavaScript", "high", "2026-02-10"));
console.log(addTask("Practice DSA", "medium", "2026-02-15"));

console.log("\nAll Tasks:");
console.log(getAllTasks());

console.log("\nCompleting Task 1:");
console.log(completeTask(1));

console.log("\nUpdated Tasks:");
console.log(getAllTasks());
