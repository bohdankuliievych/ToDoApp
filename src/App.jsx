import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import TodoForm from "./components/Todos/TodoForm";
import TodosActions from "./components/Todos/TodosActions";
import TodoList from "./components/Todos/TodoList";
import { GiH2O } from "react-icons/gi";

function App() {
	const [todos, setTodos] = useState([]);

	function addTodoHandler(string) {
		const newTodo = {
			text: string,
			isCompleted: false,
			id: uuidv4(),
		};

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

	function resetTodoHandler() {
		setTodos([]);
	}

	function deleteCompletedHandler() {
		setTodos(todos.filter((todo) => !todo.isCompleted));
	}

	const completedTodosCount = todos.filter((todo) => todo.isCompleted).length;

	return (
		<div className="App">
			<h1 className="appHeading">Todo App</h1>
			<TodoForm addTodo={addTodoHandler} />
			{todos.length > 0 && (
				<TodosActions
					completedTodosExist={Boolean(completedTodosCount)}
					resetTodo={resetTodoHandler}
					deleteCompleted={deleteCompletedHandler}
				/>
			)}
			<TodoList
				todos={todos}
				deleteTodo={deleteTodoHandler}
				toggleTodo={toggleTodoHandler}
			/>
			{completedTodosCount > 0 && (
				<h2>Completed count: {completedTodosCount}</h2>
			)}
		</div>
	);
}

export default App;
