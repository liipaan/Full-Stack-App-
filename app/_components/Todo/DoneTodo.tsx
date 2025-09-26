   
   "use client";
   
import { API_URL } from "@/lib/config";
import { useRouter } from "next/navigation";
   import React from "react";

const DoneTodo = ({ todoId, isDone }: { todoId: string; isDone: boolean }) => {
 const router = useRouter();
    const  handleDone = async () => {
        try {
            const newStatus=!isDone
          const res = await fetch(`${API_URL}/api/todo/${todoId}`, {
            method: "PUT",
            body: JSON.stringify( newStatus ),
          });
          await res.json();
          router.refresh();
        } catch (error) {
          console.log(error);
        }
    }
  return (
    <div>
      <button onClick={handleDone} type="button"
        className={`relative inline-flex items-center rounded-l-md px-2 py-1 text-sm font-semibold  bg-indigo-800 text-white shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-indigo-400`}
      >
        {isDone ? "UnDone" : "Done"}
      </button>
    </div>
  );
};

export default DoneTodo;
