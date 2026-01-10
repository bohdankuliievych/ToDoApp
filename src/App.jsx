import { useState } from "react";
import "./App.css";
import TodoForm from "./components/Todos/TodoForm";
import TodoList from "./components/Todos/TodoList";

function App() {
	const [todos, setTodos] = useState([]);

	function addTodoHandler(string) {
		setTodos([...todos, string]);
	}

	function deleteTodoHandler(index) {
		setTodos(todos.filter((todo, ind) => ind !== index));
	}

	return (
		<div className="App">
			<h1 className="appHeading">Todo App</h1>
			<TodoForm addTodo={addTodoHandler} />
			<TodoList todos={todos} deleteTodo={deleteTodoHandler} />
		</div>
	);
}

export default App;
