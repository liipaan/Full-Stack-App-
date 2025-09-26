import Image from "next/image";
import TodoForm from "./_components/Todo/TodoForm";
import Todos from "./_components/Todos";
export const dynamic = "force-dynamic";
export default function Home() {
  return (
   <main className="flex items-center justify-center flex-col max-w-lg mx-auto mt-32">
  {/*todo form */}
  <TodoForm/>
  {/* todo list */}
  <Todos/>
   </main>
  );
}
