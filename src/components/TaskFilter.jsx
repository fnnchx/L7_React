import React from 'react'
import './TaskFilter.css'

function TaskFilter({ currentFilter, onFilterChange }) {
  return (
    <div className="task-filter">
      <div className="task-filter-left">
        <span 
          className={currentFilter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          Все задачи
        </span>
        <span 
          className={currentFilter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Активные задачи
        </span>
      </div>
      
      <div className="task-filter-right">
        <span 
          className={currentFilter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Выполненные задачи
        </span>
      </div>
    </div>
  )
}

export default TaskFilter