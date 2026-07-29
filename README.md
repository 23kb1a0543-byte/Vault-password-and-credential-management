# Password Vault & Credential Management System

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Status](https://img.shields.io/badge/Status-Authentication_UI_Completed-brightgreen)
![Git](https://img.shields.io/badge/Git-Branch_D--GOWTHAM-F05032?logo=git&logoColor=white)

> Password Vault & Credential Management System - Frontend Development

---

## Project Workflow

Project Setup  
-> Login & Registration UI  
-> Form Validation  
-> Local Authentication Prototype  
-> Vault Dashboard  
-> Java Backend Integration  
-> Database Integration  
-> Security & Testing  
-> Documentation

---

## Developer

**Name:** D GOWTHAM

**Development Branch:** `D-GOWTHAM`

---

## Project Overview

The Password Vault & Credential Management System is designed to help users manage login credentials in one place. The current implementation focuses on the React.js frontend authentication flow, allowing a user to register, log in, access a basic vault dashboard, and log out.

This is an initial frontend prototype. Backend authentication, database persistence, encryption, and secure credential storage will be added in later phases.

---

## Current Progress

### Completed - Module 1: React Project Setup

- Set up the React.js frontend project
- Configured the Vite development environment
- Installed React Router DOM for page navigation
- Established routes for Login, Registration, and Vault pages

### Completed - Module 2: Authentication User Interface

- Created the Login page
- Created the Registration page
- Added fields for user name, email address, password, and password confirmation
- Added navigation between Login and Registration pages
- Applied a consistent responsive authentication-page design

### Completed - Module 3: Frontend Authentication Prototype

- Added registration form validation
- Added password confirmation validation
- Stored temporary user data in browser local storage
- Implemented login validation against registered user data
- Redirected authenticated users to the Vault page
- Implemented logout functionality

### Completed - Module 4: Vault Dashboard Placeholder

- Created a basic Vault dashboard page
- Displayed a welcome message for the logged-in user
- Added logout navigation back to the Login page

---

## Current Features

| Feature | Status |
| --- | --- |
| React frontend setup | Completed |
| Login page | Completed |
| Registration page | Completed |
| React Router navigation | Completed |
| Registration validation | Completed |
| Login validation | Completed |
| Local storage prototype | Completed |
| Vault dashboard placeholder | Completed |
| Logout | Completed |
| Java backend | Pending |
| Database integration | Pending |
| Secure password hashing | Pending |
| JWT authentication | Pending |
| Credential CRUD features | Pending |

---

## Project Structure

```text
password-vault-frontend/
|
|-- src/
|   |-- pages/
|   |   |-- Login.jsx
|   |   |-- Register.jsx
|   |   `-- Vault.jsx
|   |
|   |-- App.jsx
|   |-- main.jsx
|   `-- index.css
|
|-- public/
|-- package.json
|-- vite.config.js
`-- README.md
```

---

## Tech Stack

- React.js
- Vite
- React Router DOM
- CSS
- Browser Local Storage (prototype only)
- Visual Studio Code
- Git
- GitHub

---

## Important Security Note

The current frontend prototype uses browser local storage only to demonstrate the registration and login flow. It must not be used to store real passwords or credentials in a production application.

The final system will use a Java/Spring Boot backend, BCrypt password hashing, a secure database, JWT authentication, and encryption for saved credentials.

---

## Next Milestones

- Test Login, Registration, Vault, and Logout flows
- Improve the Vault dashboard interface
- Build Java/Spring Boot authentication APIs
- Connect the React frontend to the backend APIs
- Add database integration
- Hash passwords using BCrypt
- Implement JWT-based authentication
- Add credential creation, viewing, editing, and deletion
- Encrypt credential data before storage
- Complete testing and project documentation

---

## Status

Current progress:

- React project setup: Completed
- Login and registration UI: Completed
- Frontend authentication prototype: Completed
- Vault dashboard placeholder: Completed
- Backend and database integration: Pending

---

## Repository Updates

This repository is under active development. The next updates will introduce the Java backend, database support, secure authentication, and password-vault credential management functionality.
