import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Todo from "./Todo/Todo";
import { API_URL } from "@/lib/config";

export interface TodoItemProps {
  _id: string;
  title: string;
  isDone: boolean;
}
type todos = TodoItemProps[];
const Todos = async () => {
  const res = await fetch(`${API_URL}/api/todo`, {
    cache: "no-cache",
  });
  const todos: todos = await res.json();
  console.log(todos);

  return (
    <div className="w-full my-9">
      <Card className="shadow-2xl border border-gray-200 hover:border-gray-400">
        <CardHeader>
          <CardTitle>Todo's</CardTitle>
          <CardDescription>Become productive</CardDescription>
        </CardHeader>
        <CardContent>
          <ul role="list" className="divide-y divide-gray-100 text-blue-400">
            {todos.map((todo) => (
              <Todo todo={todo} key={todo._id} />
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Todos;
