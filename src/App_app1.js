import React from 'react';
import './App.css';
import Counter from './components/Counter';
import UserForm from './components/UserForm';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>⚡ React Counter & Form App</h1>
        <p>Assignment Demo Project</p>
      </header>
      <main className="App-main">
        <Counter />
        <UserForm />
      </main>
      <footer className="App-footer">
        <p>Built with React ⚛️ | Demo Assignment</p>
      </footer>
    </div>
  );
}

export default App;
