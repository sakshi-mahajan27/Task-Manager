import { initialTasks } from "./data";

/**
 * Simulates an asynchronous API request that fetches tasks.
 * Demonstrates Promises, setTimeout, and error simulation (Part 11 & Part 12).
 * @param {boolean} shouldFail - Allows testing the error handling UI explicitly or with random failures.
 * @returns {Promise<Array>} Resolves with task list or rejects with an Error.
 */
export function fetchTasks(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // If error test requested or random failure simulation
      if (shouldFail) {
        reject(new Error("Unable to connect to the task server. Please try again."));
      } else {
        // Return a fresh clone of initial tasks
        resolve([...initialTasks]);
      }
    }, 1000);
  });
}
