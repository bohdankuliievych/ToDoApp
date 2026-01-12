import { RiDeleteBin2Line, RiTodoFill } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import styles from "./Todo.module.css";

function Todo({ todo, deleteTodo, toggleTodo }) {
	return (
		<li
			className={`${styles.todo} ${
				todo.isCompleted ? styles.completedTodo : ""
			}`}
		>
			<RiTodoFill className={styles.todoIcon} />
			<span className={styles.todoText}>{todo.text}</span>
			<RiDeleteBin2Line
				className={styles.deleteIcon}
				onClick={() => deleteTodo(todo.id)}
			/>
			<FaCheck
				className={styles.checkIcon}
				onClick={() => {
					toggleTodo(todo.id);
				}}
			/>
		</li>
	);
}

export default Todo;
