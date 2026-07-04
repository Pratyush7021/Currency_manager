# 💱 Currency Manager

A modern web application that allows users to manage currencies and perform real-time currency conversions. The project is built using **React.js**, **Tailwind CSS**, **Supabase**, and a Currency Exchange API. It provides a clean, responsive interface for managing currencies and converting values with live exchange rates.

---

# 📖 Table of Contents

* Project Overview
* Problem Statement
* Objectives
* Features
* Technologies Used
* Project Architecture
* Project Workflow
* Challenges Faced
* Solution Approach
* Installation
* Folder Structure
* Future Enhancements
* Contributors

---

# 🚀 Project Overview

Currency conversion is one of the most common requirements in finance, travel, international business, and e-commerce. Most existing solutions either focus only on conversion or have complex user interfaces.

The goal of this project was to build a simple, responsive, and user-friendly **Currency Manager** where users can:

* Manage available currencies.
* Convert one currency into another using live exchange rates.
* Store currency data in a cloud database.
* Experience a modern dashboard with authentication.

---

# ❗ Problem Statement

People often need to convert currencies quickly while also managing a list of supported currencies. Existing solutions either lack management features or provide poor user experiences.

Our objective was to create a complete Currency Manager that combines currency management and live conversion into one application.

---

# 🎯 Objectives

* Build a responsive web application.
* Implement secure user authentication.
* Manage currencies using CRUD operations.
* Fetch live exchange rates.
* Display conversion results instantly.
* Store currency information using Supabase.
* Create a clean dashboard with modern UI.

---

# ✨ Features

## User Authentication

* User Signup
* User Login
* Logout
* Protected Dashboard
* Session Management

---

## Dashboard

* Total currencies available
* Live exchange rate display
* Responsive cards
* Modern dashboard UI

---

## Currency Management

* Add Currency
* Update Currency
* Delete Currency
* View All Currencies
* Search Currency

---

## Currency Conversion

* Select source currency
* Select destination currency
* Enter amount
* Fetch live exchange rates
* Display converted value instantly

---

## Responsive Design

* Mobile Friendly
* Tablet Friendly
* Desktop Friendly

---

## Modern UI

* Clean Layout
* Responsive Navbar
* Sidebar/Dashboard
* Beautiful Cards
* Tailwind CSS Styling

---

# 🛠 Technologies Used

## Frontend

* React.js
* React Router DOM
* Tailwind CSS
* JavaScript (ES6+)

## Backend

* Supabase

## Database

* PostgreSQL (via Supabase)

## Authentication

* Supabase Authentication

## API

* Currency Exchange API

## Version Control

* Git
* GitHub

---

# 🏗 Project Architecture

```
User
   │
   ▼
React Frontend
   │
   ├── Authentication
   │
   ├── Currency Management
   │
   ├── Currency Converter
   │
   ▼
Supabase Backend
   │
   ▼
Database
```

---

# 🔄 Complete Project Workflow

## Step 1 — Requirement Analysis

Before writing any code, we identified the project's purpose.

We asked:

* What problem are we solving?
* Who will use the application?
* What features should it provide?

After discussion, we finalized the following modules:

* Authentication
* Dashboard
* Currency Management
* Currency Converter

---

## Step 2 — Planning

We designed the application's structure.

We planned:

* Pages
* Components
* Navigation
* Database tables
* API integration

---

## Step 3 — Environment Setup

We created the React project.

Installed dependencies:

* React Router
* Tailwind CSS
* Supabase
* Axios/Fetch
* React Icons

---

## Step 4 — UI Development

We started by building the user interface.

Created:

* Navbar
* Dashboard
* Forms
* Cards
* Tables
* Buttons
* Responsive Layout

---

## Step 5 — Configure Supabase

We created:

* Supabase Project
* Database Tables
* Authentication
* API Keys

Connected the React application with Supabase.

---

## Step 6 — Authentication

Implemented:

* Signup
* Login
* Logout
* Session Handling
* Route Protection

---

## Step 7 — Database Operations

Implemented CRUD operations.

* Create Currency
* Read Currency
* Update Currency
* Delete Currency

---

## Step 8 — Exchange Rate Integration

Connected the application to a Currency Exchange API.

Implemented:

* Currency Selection
* Amount Input
* API Call
* Conversion Result

---

## Step 9 — Dashboard Development

Created dashboard cards showing:

* Total currencies
* Exchange rate information
* Quick navigation

---

## Step 10 — Testing

Tested:

* Login
* Signup
* CRUD operations
* API integration
* Responsive design
* Error handling

---

## Step 11 — Bug Fixing

Resolved:

* Authentication issues
* Email signup configuration
* API errors
* Responsive UI bugs
* State management issues
* Navigation issues

---

## Step 12 — Deployment Preparation

Prepared the project by:

* Cleaning code
* Removing unused files
* Writing documentation
* Organizing folders
* Uploading to GitHub

---

# ⚡ Challenges Faced

During development, we encountered several challenges.

### 1. Supabase Authentication

* Email signup disabled
* Email rate limits
* Session persistence

**Solution**

* Enabled authentication providers
* Configured email settings
* Implemented session management

---

### 2. API Integration

Problems:

* Invalid responses
* Error handling
* Loading states

**Solution**

* Implemented async/await
* Added proper validation
* Displayed user-friendly error messages

---

### 3. Database Operations

Problems:

* CRUD synchronization
* Data refresh

**Solution**

* Used React Hooks
* Updated state after each operation

---

### 4. Responsive Design

Problems:

* Navbar overflow
* Mobile layout
* Dashboard spacing

**Solution**

* Tailwind responsive utilities
* Flexbox
* Grid layouts

---

### 5. Route Protection

Problems:

* Unauthorized access
* Session expiration

**Solution**

* Protected routes
* Authentication checks
* Redirect logic

---

# 💡 Learning Outcomes

This project helped us learn:

* React Components
* React Hooks
* React Router
* Tailwind CSS
* Supabase Authentication
* PostgreSQL
* CRUD Operations
* REST API Integration
* State Management
* Error Handling
* Responsive Design
* Git & GitHub
* Project Architecture
* Debugging
* Clean Code Practices

---

# 📁 Folder Structure

```
Currency-Manager/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── lib/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── README.md
└── vite.config.js
```

---

# ⚙ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/currency-manager.git
```

Navigate to the project:

```bash
cd currency-manager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

# 🚀 Future Enhancements

* Currency conversion history
* Charts for exchange rate trends
* Favorites list
* Multi-language support
* Dark and Light mode
* Export conversion history
* User profile management
* Admin dashboard
* Offline support
* Real-time notifications

---

# 🤝 Contributors

Developed with dedication as a full-stack learning project using React, Tailwind CSS, Supabase, and modern web development practices.

---

# ⭐ If you found this project helpful

Please consider giving the repository a **Star ⭐** on GitHub. Your support is greatly appreciated and motivates further improvements.

---

## Thank You ❤️

