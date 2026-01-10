import { RiTodoFill } from "react-icons/ri";
import styles from "./Todo.module.css";

function Todo({ todo, index, deleteTodo }) {
	return (
		<li className={styles.todo} onDoubleClick={() => deleteTodo(index)}>
			<RiTodoFill className={styles.todoIcon} />
			{todo}
		</li>
	);
}

export default Todo;
