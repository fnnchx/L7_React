import React, { useState } from 'react'
import './TaskForm.css'

function TaskForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    description: '',
    status: 'Активная задача',
    deadline: ''
  })

  const [errors, setErrors] = useState({})

  const statusOptions = [
    'Активная задача',
    'Задача выполнена',
    'Задача отменена'
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно'
    }
    
    if (!formData.status) {
      newErrors.status = 'Статус обязателен'
    }
    
    if (!formData.deadline) {
      newErrors.deadline = 'Дедлайн обязателен'
    } else {
      const deadlineDate = new Date(formData.deadline)
      if (deadlineDate < new Date()) {
        newErrors.deadline = 'Дедлайн не может быть в прошлом'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      const date = new Date(formData.deadline)
      const formattedDate = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`
      
      onSubmit({
        ...formData,
        deadline: formattedDate
      })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2># Добавить новую задачу</h2>

      <div className="form-group">
        <label htmlFor="description">Описание</label>
        <input
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Введите описание"
          className={errors.description ? 'error' : ''}
        />
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="status">Статус</label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={errors.status ? 'error' : ''}
        >
          {statusOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        {errors.status && (
          <span className="error-message">{errors.status}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="deadline">Дедлайн</label>
        <input
          type="date"
          id="deadline"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          className={errors.deadline ? 'error' : ''}
        />
        {errors.deadline && (
          <span className="error-message">{errors.deadline}</span>
        )}
      </div>

<div className="form-actions">
  <span 
    className="submit-link"
    onClick={handleSubmit}
  >
    [Добавить задачу]
  </span>
  <span 
    className="cancel-link"
    onClick={onCancel}
  >
    [Отмена]
  </span>
</div>
    </form>
  )
}

export default TaskForm