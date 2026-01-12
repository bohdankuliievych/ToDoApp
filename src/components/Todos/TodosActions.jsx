import { RiDeleteBin2Line, RiRefreshLine } from "react-icons/ri";
import Button from "../UI/Button";
function TodosActions({ resetTodo, deleteCompleted, completedTodosExist }) {
	return (
		<>
			<Button title="Reset Todos" onClick={() => resetTodo()}>
				<RiDeleteBin2Line />
			</Button>
			<Button
				title="Delete Completed Todos"
				onClick={() => deleteCompleted()}
				disabled={!completedTodosExist}
			>
				<RiRefreshLine />
			</Button>
		</>
	);
}

export default TodosActions;
