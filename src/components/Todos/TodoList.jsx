import Todo from "./Todo";
import styles from "./TodoList.module.css";
function TodoList({ todos, deleteTodo }) {
	return todos?.length > 0 ? (
		<ul className={styles.todoList}>
			{todos.map((todo, index) => (
				<Todo key={index} todo={todo} index={index} deleteTodo={deleteTodo} />
			))}
		</ul>
	) : (
		<div>Todo list is empty</div>
	);
}

export default TodoList;
