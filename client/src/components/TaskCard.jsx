import React, { useState } from 'react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange, formatDate }) => {
  const [isChangingStatus, setIsChangingStatus] = useState(false);

  const handleStatusChange = async (newStatus) => {
    if (newStatus === task.status) return;
    
    setIsChangingStatus(true);
    try {
      await onStatusChange(task._id, { 
        title: task.title, 
        description: task.description, 
        status: newStatus 
      });
    } catch (error) {
      console.error('Error changing status:', error);
    } finally {
      setIsChangingStatus(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'TODO':
        return '#17a2b8';
      case 'IN_PROGRESS':
        return '#ffc107';
      case 'DONE':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'TODO':
        return 'To Do';
      case 'IN_PROGRESS':
        return 'In Progress';
      case 'DONE':
        return 'Done';
      default:
        return status;
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'TODO':
        return 'IN_PROGRESS';
      case 'IN_PROGRESS':
        return 'DONE';
      case 'DONE':
        return 'TODO';
      default:
        return 'TODO';
    }
  };

  const getNextStatusText = (currentStatus) => {
    const nextStatus = getNextStatus(currentStatus);
    return getStatusText(nextStatus);
  };

  return (
    <div className="task-card">
      <h4>{task.title}</h4>
      {task.description && (
        <p>{task.description}</p>
      )}
      
      <div className="task-meta">
        <div>
          <small>Created: {formatDate(task.createdAt)}</small>
          {task.updatedAt !== task.createdAt && (
            <br />
          )}
          {task.updatedAt !== task.createdAt && (
            <small>Updated: {formatDate(task.updatedAt)}</small>
          )}
        </div>
        
        <div className="task-actions">
          <button
            className="btn-small"
            style={{ 
              backgroundColor: getStatusColor(getNextStatus(task.status)),
              color: 'white'
            }}
            onClick={() => handleStatusChange(getNextStatus(task.status))}
            disabled={isChangingStatus}
            title={`Move to ${getNextStatusText(task.status)}`}
          >
            {isChangingStatus ? '...' : '→'}
          </button>
          
          <button
            className="btn-small btn-edit"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            ✏️
          </button>
          
          <button
            className="btn-small btn-delete"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;