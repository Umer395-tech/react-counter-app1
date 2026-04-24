# ⚡ React Counter & Form App

A feature-rich React application built with hooks and form validation.

## 📖 Project Description

This project demonstrates core React concepts including:
- **useState Hook** for state management
- **Counter Component** with increment, decrement, reset, and custom step size
- **Form Handling** with real-time validation and error messages
- **Component-based architecture** with modular CSS

## 🛠️ Installation Instructions

### Prerequisites
- Node.js (v14 or above) — Download from https://nodejs.org
- npm (comes with Node.js)
- Git — Download from https://git-scm.com

### Steps to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Umer395/react-counter-app.git
   cd react-counter-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production
```bash
npm run build
```

## 📋 Usage Guidelines

### Counter Features
- Click **+ Increase** to increment the counter
- Click **− Decrease** to decrement the counter
- Click **↺ Reset** to reset counter to 0
- Change the **Step Size** input to increment/decrement by custom amount
- View **action history** below the counter

### Form Features
- Fill in all required fields (marked with *)
- Real-time **validation feedback** on each field
- Select gender from dropdown
- Optionally subscribe to newsletter
- Submit to see entries listed below the form

## 📁 Folder Structure

```
react-counter-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Counter.js
│   │   ├── Counter.css
│   │   ├── UserForm.js
│   │   └── UserForm.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Deployment on GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json:
   ```json
   "homepage": "https://Umer395.github.io/react-counter-app"
   ```

3. Add scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 🧰 Technologies Used

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| React Hooks (useState) | State Management |
| CSS Modules | Component Styling |
| Git | Version Control |
| GitHub Pages | Live Deployment |

## 👤 Author

**Umer Ameer**  
Assignment Submission — Demo React Project  
Date: April 21, 2025
