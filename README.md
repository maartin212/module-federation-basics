# React Module Federation: Shell & Dashboard

This is a Micro-Frontend project using **Module Federation v2**, **Rsbuild**, and **DevExpress**. It features a Shell (Host) that consumes a Remote Dashboard with a protected login flow.

## Project Structure
- `/shell`: The Host application (Port 3000)
- `/dashboard`: The Remote application providing Login and Dashboard modules (Port 3001)

## Getting Started

### 1. Prerequisites
- **Node.js**: v20 or v22 (Recommended)
- **npm**: v10+

### 2. Installation
Install dependencies in **both** project folders:
```bash
# In the shell folder
cd shell && npm install

# In the dashboard folder
cd ../dashboard && npm install
```

### 3. Running the Projects
To see the application working, you must start **both** servers simultaneously. Open two separate terminal windows:

**Terminal 1 (Dashboard - Remote):**
```bash
cd dashboard
npm run dev
```

**Terminal 2 (Shell - Host):**
```bash
cd shell
npm run dev
```

### 4. Viewing the Application
- Open your browser to [http://localhost:3000](http://localhost:3000).
- **The Flow:**
    1. The **Shell** checks for authentication via the **AuthContext**.
    2. If not logged in, the **ProtectedRoute** redirects you to `/login`.
    3. The **Login form** is a Remote Module loaded dynamically from the Dashboard project.
    4. Upon successful login, the Shell updates its state and grants access to the protected `/dashboard` route.

### 5. Troubleshooting
- **Port Conflict:** Ensure ports `3000` and `3001` are free. You can use `npx kill-port 3000 3001` to clear them.
- **White Screen:** Check the browser console. If you see a "Failed to fetch manifest" error, ensure the **Dashboard** is running and accessible at [http://localhost:3001/mf-manifest.json](http://localhost:3001/mf-manifest.json).
- **Missing Styles:** If DevExpress components look unstyled, ensure you ran `npm install` in both directories to fetch the [DevExtreme CSS files](https://js.devexpress.com).

## Tech Stack
- **Bundler**: [Rsbuild](https://rsbuild.dev) (Rspack-based)
- **Micro-Frontends**: [Module Federation v2](https://module-federation.io)
- **UI Library**: [DevExtreme (DevExpress)](https://js.devexpress.com)
- **State Management**: React Context API
- **Routing**: [React Router v6](https://reactrouter.com)
