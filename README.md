# User List App 🚀

### Admin Dashboard & User Management System

**User List App** is a modern admin dashboard built with **React 19**, featuring a sidebar navigation, table-based user management, and real-time metrics. Designed as an advanced React portfolio project demonstrating production-ready UI/UX, responsive layouts, data persistence, and interactive CRUD operations — localized for the Indian context.

> _Also branded as **TalentFlow Hub** in the UI._

---

## 🌟 Key Features

- **Sidebar Navigation** — Clean left-panel navigation with links to Users, Dashboard, Add User, Settings, and About sections.
- **Table-Based User Directory** — Professional data table displaying user avatars, names, emails, status badges, join dates, and inline action controls.
- **Full CRUD Management** — Add, edit, toggle status, and delete users through a modal form overlay with real-time validation.
- **Toggle Switches** — Inline active/inactive toggle switches directly in the table rows for quick status changes.
- **Dynamic Live Avatar Preview** — Live-renders SVG avatars instantly as you type names (powered by the [DiceBear API](https://www.dicebear.com/)).
- **Interactive Metrics Dashboard** — Four KPI cards tracking Total Users, Active Users, Inactive Users, and New This Month.
- **Search, Filter & Sort** — Full-text search by name/email/role/location, filter by status (All / Active / Inactive), and sort by date or name.
- **Local Storage Persistence** — All directory data and theme preferences are preserved across browser sessions.
- **Light / Dark Theme** — Smooth theme toggle with CSS custom properties — accessible from the sidebar footer.
- **Indian Localization** — Indian names, +91 phone numbers, INR salary (CTC), and Indian city locations (Valsad, Mumbai, Pune, Chennai, Delhi NCR, Hyderabad).
- **Modal Form** — Add / Edit user form opens as a centered modal overlay with backdrop blur.
- **Toast Notifications** — Animated toast alerts for all CRUD operations (success, warning, danger, info).
- **Responsive Design** — Adapts gracefully to desktop, tablet, and mobile screen sizes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI Framework |
| [Vite 8](https://vite.dev/) | Build Tool & Dev Server |
| Vanilla CSS | Styling (Custom Properties, Grid, Flexbox, Keyframes) |
| [DiceBear API](https://api.dicebear.com/) | Dynamic SVG Avatars |
| Inline SVGs | Iconography |
| localStorage | Client-side Data Persistence |

---

## 📂 Project Structure

```
User List App (ReactJS)/
├── index.html                  # Entry HTML with SEO meta tags
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint flat-config
├── public/                     # Static assets
├── dist/                       # Production build output
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Main application (layout, state, CRUD logic)
    ├── index.css               # Complete design system & styles
    └── components/
        ├── UserForm.jsx        # Add / Edit user modal form with live avatar preview
        └── UserCard.jsx        # Card component (legacy / alternate view)
```

---

## 📋 React Concepts Demonstrated

### 1. Components & Props
- `App.jsx` serves as the single source of truth, managing the `users` state array.
- Props are passed down to `UserForm.jsx` including user data, callbacks (`onAddUser`, `onUpdateUser`, `onCancelEdit`), and editing state.

### 2. State Management (`useState`)
- Manages reactive states for: user directory, theme mode, search query, filter selection, sort order, editing user, form visibility, and toast queue.
- Synchronizes state with `localStorage` via `useEffect` for persistence across sessions.

### 3. Event Handling
- Form submissions (`onSubmit`) with validation and error feedback.
- Button clicks (`onClick`) for CRUD operations, navigation, and theme toggle.
- Input changes (`onChange`) for search, filters, and form fields.
- Toggle switch interactions for inline status changes.

### 4. Conditional Rendering
- **Empty States** — Displays "No users available" when the database is empty, and "No matches found" when filters return zero results.
- **Status Badges** — Conditionally renders green (Active) or red (Inactive) badges with colored dots.
- **Modal Visibility** — Form modal appears/disappears based on `showForm` state.
- **Form Modes** — Dynamically switches between "Add New User" and "Edit Member" headings, buttons, and behavior.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd "User List App (ReactJS)"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the URL shown in terminal (e.g. `http://localhost:5173/`)

### Production Build

```bash
npm run build
```

The optimized output will be generated in the `dist/` directory.

### Linting

```bash
npm run lint
```

---

## 📸 UI Overview

| Section | Description |
|---|---|
| **Sidebar** | Fixed left navigation with brand logo, nav links, admin profile, and theme toggle |
| **Metrics** | 4 KPI cards with colored icon circles (Total, Active, Inactive, New) |
| **Controls** | Search bar + status filter dropdown + sort dropdown |
| **Table** | User rows with avatar, name/email, status badge, join date, view/toggle/delete actions |
| **Modal** | Centered overlay form for adding or editing users with live avatar preview |
| **Toasts** | Bottom-right animated notifications for all operations |

---

## 🔧 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

> Built with ❤️ for portfolio showcasing & internship evaluations.
