import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'TODO'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description || '',
        status: editingTask.status
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'TODO'
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { title, description, status } = formData;

    // Basic validation
    if (!title.trim()) {
      setError('Task title is required');
      setLoading(false);
      return;
    }

    try {
      let result;
      if (editingTask) {
        result = await onSubmit(editingTask._id, { title, description, status });
      } else {
        result = await onSubmit({ title, description, status });
      }

      if (result.success) {
        if (!editingTask) {
          // Reset form only for new tasks
          setFormData({
            title: '',
            description: '',
            status: 'TODO'
          });
        }
        setError('');
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      description: '',
      status: 'TODO'
    });
    setError('');
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="task-form">
      <h3>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
      
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Task Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              maxLength={100}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description (optional)"
            maxLength={1000}
          />
        </div>

        <div>
          <button 
            type="submit" 
            className="btn"
            disabled={loading}
          >
            {loading 
              ? (editingTask ? 'Updating...' : 'Creating...') 
              : (editingTask ? 'Update Task' : 'Create Task')
            }
          </button>
          
          {editingTask && (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;