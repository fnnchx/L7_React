import React, { useState } from 'react'
import './TaskItem.css'

function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState({})
  const [editValues, setEditValues] = useState({})

  const statusOptions = [
    'Активная задача',
    'Задача выполнена',
    'Задача отменена'
  ]

  const handleDoubleClick = (field) => {
    setIsEditing({ ...isEditing, [field]: true })
    setEditValues({ ...editValues, [field]: task[field] })
  }

  const handleBlur = (field) => {
    if (editValues[field] !== undefined) {
      onUpdate(task.id, field, editValues[field])
    }
    setIsEditing({ ...isEditing, [field]: false })
  }

  const handleChange = (field, value) => {
    setEditValues({ ...editValues, [field]: value })
  }

  const handleKeyDown = (e, field) => {
    if (e.key === 'Enter') {
      handleBlur(field)
    }
    if (e.key === 'Escape') {
      setIsEditing({ ...isEditing, [field]: false })
    }
  }

  return (
    <tr className={`task-item ${task.status === 'Задача выполнена' ? 'completed' : ''}`}>
      <td 
        className="description-cell"
        onDoubleClick={() => handleDoubleClick('description')}
      >
        {isEditing.description ? (
          <input
            type="text"
            value={editValues.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            onBlur={() => handleBlur('description')}
            onKeyDown={(e) => handleKeyDown(e, 'description')}
            autoFocus
          />
        ) : (
          task.description
        )}
      </td>

      <td 
        className="status-cell"
        onDoubleClick={() => handleDoubleClick('status')}
      >
        {isEditing.status ? (
          <select
            value={editValues.status || ''}
            onChange={(e) => handleChange('status', e.target.value)}
            onBlur={() => handleBlur('status')}
            onKeyDown={(e) => handleKeyDown(e, 'status')}
            autoFocus
          >
            {statusOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <span className={`status-badge status-${task.status.replace(/\s+/g, '-').toLowerCase()}`}>
            {task.status}
          </span>
        )}
      </td>

      <td 
        className="deadline-cell"
        onDoubleClick={() => handleDoubleClick('deadline')}
      >
        {isEditing.deadline ? (
          <input
            type="date"
            value={editValues.deadline || ''}
            onChange={(e) => handleChange('deadline', e.target.value)}
            onBlur={() => handleBlur('deadline')}
            onKeyDown={(e) => handleKeyDown(e, 'deadline')}
            autoFocus
          />
        ) : (
          task.deadline
        )}
      </td>

      <td className="actions-cell">
        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
          title="Удалить задачу"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}

export default TaskItem