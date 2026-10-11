import { initialTasks } from "./data";

/**
 * Simulates fetching initial tasks asynchronously with Promise and setTimeout (Part 11).
 */
export function fetchTasks() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...initialTasks]);
    }, 1000);
  });
}
