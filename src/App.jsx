import React, { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import TaskFilter from './components/TaskFilter'
import Modal from './components/Modal'
import './App.css'

// Простая функция для генерации уникального ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function App() {
  const [tasks, setTasks] = useState([
    {
      id: generateId(),
      description: "Выполнить ЛР7",
      status: "Активная задача",
      deadline: "18.02.2025"
    },
    {
      id: generateId(),
      description: "Сдать курсы по БД",
      status: "Задача выполнена",
      deadline: "27.02.2026"
    },
    {
      id: generateId(),
      description: "Найти работу",
      status: "Задача выполнена",
      deadline: "27.02.2026"
    }
  ])

  const [filter, setFilter] = useState('all') // 'all', 'active', 'completed'
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') {
      return task.status === 'Активная задача'
    }
    if (filter === 'completed') {
      return task.status === 'Задача выполнена' || task.status === 'Задача отменена'
    }
    return true
  })

  const addTask = (newTask) => {
    setTasks([...tasks, { id: generateId(), ...newTask }])
    setIsModalOpen(false)
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const updateTask = (id, field, value) => {
    if (!value.trim()) {
      alert(`Поле ${field} не может быть пустым!`)
      return
    }
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, [field]: value } : task
    ))
  }

// App.jsx - возвращаемая часть
return (
  <div className="app">
    <header className="app-header">
      <div className="container">
        <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
      </div>
    </header>

    <main className="app-main">
      <div className="container">
        <TaskList 
          tasks={filteredTasks}
          onDelete={deleteTask}
          onUpdate={updateTask}
        />
        
        {/* Розовая кнопка добавления */}
        <div className="add-task-section">
          <button 
            className="add-task-button"
            onClick={() => setIsModalOpen(true)}
          >
            [Добавить задачу]
          </button>
        </div>
      </div>
    </main>

    {isModalOpen && (
      <Modal onClose={() => setIsModalOpen(false)}>
        <TaskForm 
          onSubmit={addTask}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    )}
  </div>
)
}

export default App