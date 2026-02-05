import React from 'react'
import TaskItem from './TaskItem'
import './TaskList.css'

function TaskList({ tasks, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return <div className="empty-message">Нет задач для отображения</div>
  }

  return (
    <div className="task-list-container">
      <table className="task-table">
        <thead>
          <tr>
            <th>Описание</th>
            <th>Статус</th>
            <th>Дедлайн</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskList