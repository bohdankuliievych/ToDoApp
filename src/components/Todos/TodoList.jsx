import Todo from "./Todo";
import styles from "./TodoList.module.css";

function TodoList({ todos, deleteTodo, toggleTodo }) {
	return todos?.length > 0 ? (
		<ul className={styles.todoList}>
			{todos.map((todo) => (
				<Todo
					key={todo.id}
					todo={todo}
					deleteTodo={deleteTodo}
					toggleTodo={toggleTodo}
				/>
			))}
		</ul>
	) : (
		<div>Todo list is empty</div>
	);
}

export default TodoList;
