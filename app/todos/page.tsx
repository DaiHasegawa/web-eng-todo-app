import { todos } from "@/lib/todo-data";

import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";

export default function TodoPage() {
    console.log("サーバで一覧を組み立てる");
    return (
        <main>
            <h1>TODO</h1>
            <AddTodoForm></AddTodoForm>
            <TodoList todos={todos}></TodoList>
        </main>
    );
}