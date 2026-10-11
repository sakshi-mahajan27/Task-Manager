# Task Manager

A React-based Task Manager application demonstrating core JavaScript (ES6+) and React fundamentals: components, props, state, controlled forms, immutable state updates, derived state, `useEffect` synchronizations, and simulated asynchronous data fetching with promises and error states.

---

## Features

- **Asynchronous Task Loading**: Simulates real-world network requests using JavaScript `Promise`, `setTimeout`, and `async/await`.
- **Loading, Error, and Empty States**: Gracefully handles network latency (`Loading tasks...`), connection failures (`Unable to load tasks` with a "Try Again" recovery button), and empty task criteria.
- **Controlled Add Task Form**: Built with `useState`, `onChange`, and `onSubmit` preventing empty title submissions with real-time validation error messaging.
- **Immutable State Management**: State updates for adding, toggling completion, and deleting tasks are handled strictly immutably via array spread and `map()` / `filter()`.
- **Filtering & Search**:
  - Filter by completion status (`All`, `Pending`, `Completed`).
  - Filter by priority (`All`, `High`, `Medium`, `Low`).
  - Instant search filtering by task title.
- **Derived Statistics**: Real-time computation of total, completed, pending, and high-priority tasks derived directly during render without redundant state.
- **External Synchronization with `useEffect`**: Automatically synchronizes the browser tab's `document.title` to reflect total and pending task counts whenever state changes.
- **Interactive Network Simulation Toolbar**: Dedicated controls to test data reloading and error fallbacks on demand.

---

## Tech Stack

- **React 19**
- **JavaScript (ES6+)**
- **Vite**
- **Vanilla CSS (Modern Dark Mode with Slate & Violet palette)**

---

## Project Structure

```
TaskManager/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # App heading, title, and descriptive badge
│   │   ├── TaskForm.jsx     # Controlled form with validation for adding tasks
│   │   ├── TaskList.jsx     # Task container with search and dropdown filters
│   │   ├── TaskItem.jsx     # Reusable individual task item with toggle & delete
│   │   └── TaskStats.jsx    # Real-time computed metrics and status cards
│   ├── api.js               # Mock API using Promises & setTimeout
│   ├── data.js              # Initial sample task dataset (5 tasks)
│   ├── App.jsx              # Top-level state owner, coordinator, and data flow
│   ├── App.css              # Custom styling, typography, animations, and layout
│   ├── index.css            # Global resets and CSS variables
│   └── main.jsx             # React DOM entry point
├── package.json
└── README.md
```

---

## How to Run

1. Clone or extract the project repository.
2. Navigate into the project folder:
   ```bash
   cd TaskManager
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Vite local development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```
6. To create a production build:
   ```bash
   npm run build
   ```

---

## Screenshots & Visual Walkthrough

> *When previewing in browser (`http://localhost:5173`):*

1. **Main Task List & Statistics**:
   Displays the overview metrics (Total Tasks, Completed, Pending, High Priority Active), the Add Task form, and the default task items.
2. **Add Task Form Validation**:
   Attempting to add a task with an empty title displays an inline error alert: `"Task title is required."`
3. **Filtered & Search Results**:
   Selecting "Pending" or filtering by priority dynamically narrows the visible list without losing original data.
4. **Loading & Error Recovery**:
   Clicking "Simulate Server Error" displays a prominent error state with `"Unable to load tasks"` and a `"Try Again"` action button that restores state.

---

## What I Learned

1. **Component Composition & One-Way Data Flow**: Data flows unidirectionally down from parent to child via `props`, while child components communicate actions upward using event callbacks.
2. **Controlled Form Inputs**: Keeping input values driven by React state (`value={title}` and `onChange`) ensures the UI state is always predictable and easy to validate before submission.
3. **Derived State vs. Redundant State**: Calculating `visibleTasks`, `completedCount`, and `pendingCount` during render from existing state rather than storing them in separate state variables prevents sync bugs and extra re-renders.
4. **Immutability in React**: Using array methods like `.map()`, `.filter()`, and object spread `{ ...task, completed: !task.completed }` instead of mutating objects in-place guarantees that React accurately detects reference changes and triggers appropriate re-renders.
5. **Async Handling with Hooks**: Utilizing `useEffect` combined with `async/await` and Promises to model realistic loading, error, and resolved states.

---

## My Understanding

### Q1: Why does React need state instead of ordinary JavaScript variables?
Ordinary JavaScript local variables declared within a component function are re-initialized on every render. If you modify an ordinary variable (e.g. `let count = 0; count++`), React has no mechanism to know that the data changed, so it will **not** trigger a re-render to update the DOM. React `useState` retains the data between renders and notifies React that the UI needs to be re-rendered whenever the setter function is invoked.

### Q2: Explain: State update → Render → UI update
1. **State update**: A setter function (e.g., `setTasks(...)`) is called, scheduling a state change and informing React that the component's state has changed.
2. **Render**: React calls the component function again with the updated state values, evaluating JSX to produce a new Virtual DOM tree representing what the UI should look like.
3. **UI update (Commit)**: React compares (diffs) the new Virtual DOM with the previous Virtual DOM, identifies the exact differences, and efficiently updates only the corresponding real DOM nodes in the browser.

### Q3: Explain why this works:
```javascript
setTasks((prevTasks) =>
  prevTasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  )
);
```
- `setTasks((prevTasks) => ...)` uses the **functional updater form**, ensuring we operate on the most up-to-date state snapshot even if multiple updates are queued.
- `prevTasks.map(...)` returns a **brand-new array** rather than modifying the existing one.
- For the matching task (`task.id === id`), `{ ...task, completed: !task.completed }` creates a **new task object** with all original properties copied over and `completed` inverted.
- For all other tasks, the original task reference is retained.
- Because a new array reference with a new task object reference is passed to `setTasks`, React detects that the state changed and schedules a clean re-render.

### Q4: What problem do components solve?
Components solve the problems of **code duplication, maintainability, and complexity**. Instead of managing one monolithic, unwieldy HTML/JS file, components break down the user interface into small, self-contained, reusable, and testable building blocks. Each component owns its own presentation and logic, making applications modular and scalable.

### Q5: Why is useEffect appropriate for synchronizing document.title?
`document.title` is part of the browser's DOM (an **external system outside React's virtual DOM tree**). Calculating the title or counting tasks is a pure derived calculation, but modifying the browser's window title is a **side effect**. `useEffect` is designed specifically to run side effects after rendering, keeping the external environment in sync with current React state and avoiding side-effect execution inside pure render functions.

### Q6: Why should visibleTasks normally be derived from tasks and filter rather than stored separately?
If `visibleTasks` were stored in its own state variable, every time a task is added, deleted, toggled, or the filter is changed, two separate states would have to be manually synchronized. This creates **state duplication**, risks race conditions, and introduces synchronization bugs where `visibleTasks` goes out of sync with `tasks`. By deriving `visibleTasks` directly during the render pass (`const visibleTasks = tasks.filter(...)`), `visibleTasks` is always guaranteed to be 100% accurate, requires less memory, and eliminates unnecessary state management code.

---

## Required Debugging Exercise Insights

- **Bug 1 (`onClick={handleClick()}`)**:
  - *Why it is wrong*: Invoking the function immediately with parentheses executes `handleClick` during component render time rather than on click. It attaches the *returned value* (often `undefined`) to the event handler and can trigger infinite re-render loops if `handleClick` updates state.
  - *Correction*: Pass the function reference `onClick={handleClick}` or an arrow function `onClick={() => handleClick(id)}`.
- **Bug 2 (`tasks.map((task) => { <TaskItem task={task} />; })`)**:
  - *Why no UI is returned*: In JavaScript arrow functions with curly braces `{ ... }`, a body block is entered and nothing is returned unless the `return` keyword is used. Without `return`, `.map()` produces an array of `undefined` values.
  - *Correction*: Use implicit return with parentheses `tasks.map(task => (<TaskItem ... />))` or explicit return `return <TaskItem ... />`.
- **Bug 3 (`task.completed = true;`)**:
  - *Why not preferred*: Directly mutating an object property changes the internal data without changing the object reference. React compares states by shallow reference equality (`prev !== next`). Mutating state directly causes React to miss the update, leading to stale UI and bugs in concurrent features.

---

## Challenges I Faced

1. **Balancing Multiple Filters and Search**: Integrating priority filtering, status filtering, and search title matching cleanly without creating nested states. Resolved this by chaining boolean filter expressions in a single `.filter()` pass.
2. **Graceful Asynchronous Transitions**: Managing the transition between loading spinners, error alerts with retry triggers, and populated lists while preserving user actions. Handled this cleanly via explicit `isLoading` and `error` state flags coordinated inside `useEffect`.
