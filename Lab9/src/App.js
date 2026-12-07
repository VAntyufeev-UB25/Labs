import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Task1Calculator from './components/Task1Calculator';
import Task2Posts from './components/Task2Posts';
import Task3Router from './components/Task3Router';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
        <Link to="/">Задание 1: Калькулятор</Link>
        <Link to="/task2">Задание 2: Посты</Link>
        <Link to="/task3">Задание 3: Redux + Router</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Task1Calculator />} />
        <Route path="/task2" element={<Task2Posts />} />
        <Route path="/task3/*" element={<Task3Router />} />
      </Routes>
    </div>
  );
}

export default App;