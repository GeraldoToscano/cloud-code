# Project Guide: Monorepo with React (Vite) and NestJS

This project is a monorepo managed with pnpm workspaces, containing two main applications: a React frontend built with Vite and a NestJS backend. This setup allows for streamlined development and shared dependencies between the applications.

## 1. Project Overview

*   **Purpose:** This monorepo serves as a foundation for a web application, separating the user interface (React) from the API and business logic (NestJS).
*   **Key Technologies:**
    *   **Monorepo Management:** pnpm workspaces
    *   **Frontend:** React, Vite (for fast development and bundling), **Atomic Design principles, Tailwind CSS, comprehensive component testing.**
    *   **Backend:** NestJS (a progressive Node.js framework for building efficient, reliable and scalable server-side applications), **adhering to REST principles.**
    *   **Language:** TypeScript (for both frontend and backend)
    *   **Package Manager:** pnpm
    *   **Version Control:** Git with **Conventional Commits.**
*   **High-level Architecture:**
    *   `apps/react-app`: Frontend application responsible for the user interface.
    *   `apps/nest-app`: Backend application providing APIs for the frontend.
    *   `pnpm-workspace.yaml`: Defines the workspace structure.
    *   Root `package.json`: Contains scripts to manage both applications from the workspace root.

## 2. Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js:** (LTS version recommended)
*   **pnpm:** (Install globally: `npm install -g pnpm`)
*   **Git:** (For version control)

### Installation Instructions

1.  **Clone the repository:**

