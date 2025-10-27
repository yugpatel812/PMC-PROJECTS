import { useState } from 'react';

function TaskForm({ initialText = '', onSubmit }) {
  const [text, setText] = useState(initialText);

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter a task"
        required
      />

      {/* Button label changes based on whether it's for editing or adding */}
      <button type="submit">{initialText ? 'Update' : 'Add'}</button>
    </form>
  );
}

export default TaskForm;
