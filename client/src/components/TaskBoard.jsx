import React from 'react';
import TaskCard from './TaskCard';

const TaskBoard = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  const todoTasks = tasks.filter(task => task.status === 'TODO');
  const inProgressTasks = tasks.filter(task => task.status === 'IN_PROGRESS');
  const doneTasks = tasks.filter(task => task.status === 'DONE');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="task-board">
      <div className="task-column todo">
        <h3>To Do ({todoTasks.length})</h3>
        {todoTasks.length === 0 ? (
          <p style={{ color: '#999', fontStyle: 'italic' }}>No tasks in this column</p>
        ) : (
          todoTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              formatDate={formatDate}
            />
          ))
        )}
      </div>

      <div className="task-column in-progress">
        <h3>In Progress ({inProgressTasks.length})</h3>
        {inProgressTasks.length === 0 ? (
          <p style={{ color: '#999', fontStyle: 'italic' }}>No tasks in this column</p>
        ) : (
          inProgressTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              formatDate={formatDate}
            />
          ))
        )}
      </div>

      <div className="task-column done">
        <h3>Done ({doneTasks.length})</h3>
        {doneTasks.length === 0 ? (
          <p style={{ color: '#999', fontStyle: 'italic' }}>No tasks in this column</p>
        ) : (
          doneTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              formatDate={formatDate}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskBoard;