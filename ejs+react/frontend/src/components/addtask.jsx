import { useState } from 'react';

function AddTask({ onAddTask }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask(title.trim());
      setTitle('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add new task..."
        className="task-input"
      />
      <button type="submit" className="add-btn">Додати</button>
    </form>
  );
}

export default AddTask;