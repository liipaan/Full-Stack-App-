"use client";

import { API_URL } from "@/lib/config";
import { useRouter } from "next/navigation";
import React from "react";

const DeleteTodo = ({ todoId }: { todoId: string }) => {
  const router = useRouter();
  const handleDelete = async () => {
    try {
      const res = await fetch(`${API_URL}/api/todo/${todoId}`, {
        method: "DELETE",
      });
      await res.json();
      router.refresh();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <button
        onClick={handleDelete}
        type="button"
        className={`relative inline-flex items-center rounded-r-md   px-2 py-1 text-sm font-semibold bg-rose-900 shadow-sm ring-1 text-white ring-inset ring-rose-600 hover:bg-rose-500`}
      >
        Delete
      </button>
    </div>
  );
};

export default DeleteTodo;
