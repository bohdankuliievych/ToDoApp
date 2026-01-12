import { useState } from "react";
import styles from "./TodoForm.module.css";
import Button from "../UI/Button";

function TodoForm({ addTodo }) {
	const [inputText, setInputText] = useState("");

	function submitHandler(e) {
		e.preventDefault();
		addTodo(inputText);
		setInputText("");
	}

	return (
		<div className={styles.todoFormContainer}>
			<form onSubmit={submitHandler}>
				<input
					name="todo-input"
					placeholder="Enter new Todo"
					value={inputText}
					onChange={(e) => setInputText(e.target.value)}
				/>
				<Button type="submit">Submit</Button>
			</form>
		</div>
	);
}

export default TodoForm;
