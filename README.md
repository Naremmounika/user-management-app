# 📊 User Management Dashboard (React CRUD App)

A modern React-based User Management Dashboard with full CRUD functionality. Built using React, Axios, and JSONPlaceholder API. It supports searching, filtering, sorting, pagination, form validation, and modals.

---


## 📸 Preview
Add screenshots here:
- Dashboard View
- Add/Edit User Modal
- Filter Popup
- Delete Confirmation Modal

---

## ✨ Features

### 🔹 Core Features
- Fetch users from API (JSONPlaceholder)
- Add new user
- Edit existing user
- Delete user with confirmation modal
- Search users by first name, last name, or email
- Filter users by:
  - First Name
  - Last Name
  - Department
- Sorting (First Name, Last Name, Email, Department)
- Pagination (5 / 10 / 25 / 50 rows per page)

---

### 🔹 UI/UX Features
- Responsive design (mobile + desktop)
- Toast notifications for actions
- Loading spinner
- Error handling UI
- Empty state handling
- Department color badges
- Statistics cards (Total users + department-wise count)
- Custom delete confirmation modal
- Clean and modern UI

---

### 🔹 Form Features
- Controlled inputs
- Form validation
- Email validation
- Inline error messages
- Edit mode support

---

## 🛠️ Tech Stack

- React JS (Hooks: useState, useEffect, useMemo)
- Axios
- CSS3
- React Toastify
- JSONPlaceholder API

---

## 📁 Project Structure

src/
│
├── api/
│   └── userService.js
│
├── components/
│   ├── Header/
│   ├── SearchBar/
│   ├── UserTable/
│   ├── UserForm/
│   ├── Pagination/
│   ├── FilterPopup/
│   ├── ConfirmDelete/
│   ├── Loader/
│   ├── Statistics/
│   └── Footer/
│
├── App.jsx
├── main.jsx
└── styles/
    └── global.css

---

## ⚙️ Installation & Setup

### Clone the repository
git clone https://github.com/your-username/user-management-dashboard.git

### Install dependencies
npm install

### Run the project
npm run dev

---

## 🔗 API Used
https://jsonplaceholder.typicode.com/users

---

## 📌 Key Learnings
- React component architecture
- CRUD operations with API
- State management with hooks
- Filtering, sorting, pagination logic
- Form validation
- UI/UX improvements

-