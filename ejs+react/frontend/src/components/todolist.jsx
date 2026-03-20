function TodoList({ tasks, onDeleteTask, onUpdateTask }) {
  return (
    <ul className="todo-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={() => onDeleteTask(task.id)}
          onUpdate={title => onUpdateTask(task.id, title)}
        />
      ))}
    </ul>
  );
}

export default TodoList;