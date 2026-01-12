import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import TodoForm from "./components/Todos/TodoForm";
import TodoList from "./components/Todos/TodoList";

function App() {
	const [todos, setTodos] = useState([]);

	function addTodoHandler(string) {
		const newTodo = {
			text: string,
			isCompleted: false,
			id: uuidv4(),
		};
		console.log(todos);
		setTodos([...todos, newTodo]);
	}

	function deleteTodoHandler(id) {
		setTodos(todos.filter((todo) => todo.id !== id));
	}

	function toggleTodoHandler(id) {
		setTodos(
			todos.map((todo) =>
				todo.id === id
					? { ...todo, isCompleted: !todo.isCompleted }
					: { ...todo }
			)
		);
	}

	return (
		<div className="App">
			<h1 className="appHeading">Todo App</h1>
			<TodoForm addTodo={addTodoHandler} />
			<TodoList
				todos={todos}
				deleteTodo={deleteTodoHandler}
				toggleTodo={toggleTodoHandler}
			/>
		</div>
	);
}

export default App;
