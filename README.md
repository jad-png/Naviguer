# JobFinder - Premium Job Search Application

Welcome to **JobFinder**, a state-of-the-art Single Page Application (SPA) built with Angular 17+ and NgRx.

## 🚀 Key Features

- **Advanced Job Search**: Instant search using public job APIs (Adzuna integration).
- **NgRx State Management**: Reactive management of favorite job offers.
- **Application Tracking**: Keep record of all your job applications with status updates.
- **Secure Auth**: Persistence-ready authentication flow with JSON Server.
- **Premium UI**: Crafted with Tailwind CSS, featuring modern typography, glassmorphism, and smooth transitions.

## 🛠️ Technology Stack

- **Framework**: [Angular 17+](https://angular.dev/)
- **State Management**: [@ngrx/store](https://ngrx.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Mock Backend**: [JSON Server](https://github.com/typicode/json-server)
- **Icons**: [Lucide Angular](https://lucide.dev/)

## 🏁 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start JSON Server**:
   ```bash
   npx json-server --watch db.json --port 3000
   ```

3. **Launch Application**:
   ```bash
   npm start
   ```

## 🏗️ Project Structure

- `src/app/core`: Services, Models, Guards.
- `src/app/features`: Feature-based modules (Auth, Jobs, Favorites, Applications).
- `src/app/store`: NgRx state definitions.
- `src/app/shared`: Reusable components (Navbar).

Enjoy finding your next dream job! 🌟
