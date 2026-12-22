# WorkSync React Frontend

React + Vite frontend for the Smart Employee Workload Balancing System.

## Requirements
- Node.js 18+
- Spring Boot backend running at `http://localhost:8080`
- MySQL database configured by the backend

## Run
1. Extract this ZIP.
2. Open the extracted `worksync-react-frontend` folder in VS Code.
3. Open a terminal using **Command Prompt (cmd)**.
4. Run:

   ```cmd
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173`.

## Backend connection
The frontend calls `http://localhost:8080/api` by default. To change it, create a `.env` file in the project root based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Restart `npm run dev` after changing `.env`.

## CORS
If the browser reports a CORS error, allow the React origin in the Spring Boot backend. For example, add `@CrossOrigin(origins = "http://localhost:5173")` to both `EmployeeController` and `TaskController`, or configure equivalent global CORS.

## Included screens
- Dashboard
- Employees: list, search, add, view, edit, delete
- Tasks: list, search, add, edit, delete, status update, auto-assign, redistribute
- Workload Reports
- Settings / backend connection status

## Notes
- The app expects the backend endpoints documented in the project conversation:
  - `/api/employees`, `/api/employees/workload-dashboard`, `/api/employees/workload-report`
  - `/api/tasks`, `/api/tasks/auto-assign`, `/api/tasks/{id}/redistribute`, `/api/tasks/{id}/status`
- The API payloads are based on the current backend entity and DTO fields.
- If your backend uses a slightly different validation rule or JSON field, adjust the relevant form payload in `src/pages/Employees.jsx` or `src/pages/Tasks.jsx`.
- No WebSocket or AI/ML is used.
