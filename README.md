# Course Management Dashboard

This is a Course Management Dashboard application built with Angular 19. It provides an intuitive interface for managing courses, complete with features for adding, editing, and displaying course details. The application utilizes a mock backend API via `json-server` for local development.

## 🚀 Quick Start

To get the application up and running locally on your machine, follow these steps.

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.x or later recommended)
- **npm** (comes with Node.js)
- **Angular CLI** (optional but recommended for development: `npm install -g @angular/cli`)

### Installation

1. Navigate to the project root directory in your terminal.
2. Install the required dependencies:
   ```bash
   npm install
   ```

### Running the Application

This project uses `concurrently` to run both the Angular frontend and the JSON Server mock backend with a single command.

To start the development environment, run:

```bash
npm run dev
```

**What this command does:**
1. Starts the **mock backend API** (`json-server`) on `http://localhost:3000`, serving data from the `db.json` file.
2. Starts the **Angular development server** (`ng serve`) on `http://localhost:4200`.

Once the terminal indicates that compilation was successful, open your browser and navigate to:
**[http://localhost:4200](http://localhost:4200)**

The application will automatically reload if you change any of the source files.

---

## 🛠 Available Scripts

In the project directory, you can run the following commands:

- `npm run dev`: Starts both the frontend server and the mock API concurrently. (**Recommended for development**)
- `npm run api`: Starts only the mock backend API (`json-server` on port 3000).
- `npm start`: Starts only the Angular frontend development server (`ng serve`).
- `npm run build`: Compiles the application for production and stores the build artifacts in the `dist/` directory.
- `npm test`: Executes unit tests via [Karma](https://karma-runner.github.io).

---

## 📁 Project Structure Highlights

The project architecture follows Angular best practices, focusing on modularity and separation of concerns. Here is an overview of the core folder structure within `src/app`:

- **`core/`**: Contains singleton services, interceptors, guards, and app-wide configurations that should be instantiated only once.
- **`shared/`**: Houses reusable UI components (like toasts, buttons, or dialogs), directives, and pipes that are used across multiple features.
- **`layout/`**: Contains components that define the overall application shell, such as the navigation bar, sidebar, and footer.
- **`features/`**: Groups feature-based modules. Each feature folder (e.g., `courses`) contains its own pages, components, services, and routing.
  - **`features/courses/`**: The main domain module for this application, encompassing the course list view, course creation/editing, and course details views.
- **`db.json`**: Acts as the local mock database for the `json-server`. It stores all course, category, and user data, simulating a RESTful API.
- **`angular.json`**: Contains the workspace configuration for the Angular CLI.

---

## ✨ Features

The Course Management Dashboard offers a comprehensive set of tools and architectural patterns:

- **Course Management (CRUD)**:
  - Create, Read, Update, and Delete courses with full functionality.
- **Data Presentation**:
  - **Pagination**: Navigate through large lists of courses seamlessly.
  - **Sorting**: Order the courses based on various data columns.
  - **Reusable Table Component**: A flexible and generic component built to handle and display structured data.
- **User Interface & Experience (UI/UX)**:
  - **Loading Skeleton**: Displays skeleton screens while data is being fetched to improve perceived performance.
  - **Toast Notifications**: Provides instant user feedback on actions (e.g., success, error alerts).
  - **Confirmation Modal**: Prevents accidental deletions or critical actions by prompting the user for confirmation.
- **Architecture & Performance**:
  - **Lazy-Loaded Feature Module**: Optimizes performance by loading the courses module only when navigated to.
  - **Clean and Scalable Folder Structure**: Strictly adheres to best practices with clear separation between Core, Shared, Layout, and Features.
- **Security & Reliability**:
  - **Route Guards**: Protects and secures application routes to manage navigation access.
  - **Basic Unit Tests**: Test suites included to verify component, service, and interceptor behaviors.
- **Form Handling**:
  - Uses Angular Reactive Forms for robust data entry and validation when adding or editing courses.
- **Mock Backend Integration**:
  - Utilizes `json-server` to mock a fully functional REST API.

---

## 🔐 Authentication & Authorization

The application uses a functional approach to handle security, simulating a real-world scenario where user roles determine access.

### How it Works
1. **Authentication Service (`AuthService`)**: Acts as the central source of truth for the user's identity and mock token. It currently simulates an active user session by returning a `MOCK_USER` object.
2. **Interceptors (`authInterceptor`)**: Intercepts outgoing HTTP requests and appends an `Authorization: Bearer <token>` header, ensuring backend requests are authenticated.
3. **Route Guards (`authGuard` & `roleGuard`)**: 
   - `authGuard`: Checks for the presence of a token in `localStorage` to allow or deny route access.
   - `roleGuard`: Checks the active user's role against the required roles for a specific route (e.g., restricting access to admin-only pages).
4. **UI Directive (`appHasRole`)**: A structural directive (`*appHasRole="'admin'"`) that renders or completely removes DOM elements based on the current user's role, preventing unauthorized users from seeing restricted UI elements.

### How to Change Users (Simulate Roles)
To test how the application behaves for different users (e.g., a standard user vs. an admin), you can modify the mock user in the `AuthService`:
1. Open `src/app/core/services/auth.service.ts`.
2. Locate the `MOCK_USER` property.
3. Change the `role` to `'user'` or `'admin'` (or any custom role you want to test).
   ```typescript
   private readonly MOCK_USER: AuthUser = {
     id:    1,
     name:  'Omar Admin',
     email: 'admin@coursedash.com',
     role:  'user', // Change from 'admin' to 'user' to simulate a standard user
     token: 'mock-jwt-token-user-12345',
   };
   ```
4. Save the file. The application will automatically reload, and the UI/route guards will enforce the new role permissions.

### How to Test
The security implementation includes comprehensive unit tests using Angular's testing utilities and Jasmine:
- **Testing Services**: `auth.service.spec.ts` configures the `TestBed` and verifies that the service correctly returns the mock user and retrieves the token.
- **Testing Guards**: Because guards are functions, they are tested using `TestBed.runInInjectionContext` in `auth.guard.spec.ts` and `role.guard.spec.ts`. Mocks are used for the `Router` and `AuthService` to simulate different user states and verify correct redirection logic.
- **Testing Interceptors**: Tested in `auth.interceptor.spec.ts` by mocking an `HttpRequest` and an `HttpHandler` (`next`), ensuring the `Authorization` header is attached correctly when a token exists.
- **Testing Directives**: Tested inside a dummy host component in `has-role.directive.spec.ts`. The `AuthService` is mocked to ensure DOM elements are successfully rendered or removed based on the returned user role.

---

## 💻 Tech Stack

- **Frontend**: Angular 19, TypeScript, HTML, CSS
- **Mock Backend**: JSON Server
- **Tooling**: Angular CLI, npm
