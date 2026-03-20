import { useState } from 'react';

function TodoItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEdit = () => {
    if (isEditing && editTitle.trim()) {
      onUpdate(editTitle.trim());
    }
    setIsEditing(!isEditing);
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <button onClick={handleEdit} className="save-btn">✓</button>
        </>
      ) : (
        <>
          <span className="task-title">{task.title}</span>
          <div className="actions">
            <button onClick={handleEdit} className="edit-btn">✏️</button>
            <button onClick={onDelete} className="delete-btn">🗑️</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;