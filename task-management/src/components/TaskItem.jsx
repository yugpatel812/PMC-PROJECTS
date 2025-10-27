import TaskForm from './TaskForm';
import { useState } from 'react';

function TaskItem({ task, onUpdate, onDelete }) {
  // Track if we're in editing mode
  const [editing, setEditing] = useState(false);

  // Toggle the "completed" status of the task
  const handleToggleComplete = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const handleEdit = newText => {
    onUpdate(task.id, { text: newText });
    setEditing(false); // Exit editing mode
  };

  return (
    <div className="task-item">
      {editing ? (
        // If editing, show the TaskForm with current text
        <TaskForm initialText={task.text} onSubmit={handleEdit} />
      ) : (
        <>
          {/* Task display (text with line-through if completed) */}
          <div style={{ display: 'inline-block', width: '200px' }}>
            <strong
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
              }}
            >
              {task.text}
            </strong>
          </div>

          {/* Button to toggle completion status */}
          <button onClick={handleToggleComplete}>
            {task.completed ? 'Undo' : 'Complete'}
          </button>
          {/* Button to enable editing mode */}
          <button onClick={() => setEditing(true)}>Edit</button>
          {/* Button to delete the task */}
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default TaskItem;
