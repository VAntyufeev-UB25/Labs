import { useState, useEffect } from 'react';
import './index.css';

// 1. Компонент формы добавления задачи
function TodoForm({ addTask }) {
  const [taskName, setTaskName] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (taskName.trim() === '') return;
    addTask(taskName);
    setTaskName('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="new-todo" className="visually-hidden">
        Что нужно сделать?
      </label>
      <input
        id="new-todo"
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Добавьте новую задачу..."
        autoComplete="off"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

// 2. Компонент отдельного элемента списка
function TodoItem({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);

  // Логика сохранения отредактированного названия
  function handleEditSubmit(e) {
    e.preventDefault();
    if (editName.trim() === '') return;
    editTask(task.id, editName);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className="todo-item">
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <label htmlFor={`edit-${task.id}`} className="visually-hidden">
            Редактировать задачу
          </label>
          <input
            id={`edit-${task.id}`}
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            autoFocus
          />
          <button type="submit">Сохранить</button>
          <button type="button" onClick={() => setIsEditing(false)}>Отмена</button>
        </form>
      </li>
    );
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        className="checkbox"
        id={`todo-${task.id}`}
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <label htmlFor={`todo-${task.id}`} className={`label ${task.completed ? 'completed' : ''}`}>
        {task.name}
      </label>
      <div className="actions">
        <button type="button" onClick={() => setIsEditing(true)}>Редактировать</button>
        <button type="button" onClick={() => deleteTask(task.id)}>Удалить</button>
      </div>
    </li>
  );
}

// 3. Главный компонент App
function App() {
  // 4. Состояние (State) приложения
  const [tasks, setTasks] = useState(() => {
    // Загрузка из localStorage при первом рендере
    const saved = localStorage.getItem('todo-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('All');

  // Сохранение в localStorage при каждом изменении массива задач
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Функции-обработчики событий
  const addTask = (name) => {
    const newTask = { id: Date.now(), name, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newName) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, name: newName } : task
    ));
  };

  // Фильтрация задач
  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true; // Все задачи
  });

  const tasksNoun = tasks.filter(t => !t.completed).length === 1 ? 'задача' : 'задач';
  const remainingCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="app-container" style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', background: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h1>Список задач (ToDo List)</h1>
      
      <TodoForm addTask={addTask} />

      <div className="filters">
        {['All', 'Active', 'Completed'].map(f => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === 'All' ? 'Все' : f === 'Active' ? 'Активные' : 'Завершенные'}
          </button>
        ))}
      </div>

      <h2 id="list-heading">
        Осталось {remainingCount} {tasksNoun}
      </h2>

      <ul
        className="todo-list"
        role="list"
        aria-labelledby="list-heading"
      >
        {filteredTasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}
      </ul>
      {filteredTasks.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888' }}>Здесь пока ничего нет</p>
      )}
    </div>
  );
}

export default App;