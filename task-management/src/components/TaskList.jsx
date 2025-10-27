import TaskItem from './TaskItem';

function TaskList({ tasks, onUpdate, onDelete }) {
  // If there are no tasks, display a fallback message
  if (!tasks.length) {
    return <p>No tasks.</p>;
  }

  return (
    <div className="task-list">
      {/* renders a list of TaskItem components */}
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
