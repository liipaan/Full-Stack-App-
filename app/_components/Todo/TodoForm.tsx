"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { API_URL } from "@/lib/config";
import { useRouter } from "next/navigation";
import React from "react";

const TodoForm = () => {
  const router = useRouter();
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = {
      title: formData.get("title"),
    };
    try {
      const res = await fetch(`${API_URL}/api/todo`, {
        method: "POST",
        body: JSON.stringify(data),
      });
      await res.json();
      router.refresh();
      form.reset();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="w-full  " onSubmit={handleSubmit}>
      <div className="grid w-full items-center gap-4">
        <div className="flex flex-col -space-y-1.5 gap-4 ">
          <Label htmlFor="title" className="text-2xl font-bold">
            Title
          </Label>
          <Input
            className="bg-transparent border-0 outline-none focus:outline-none shadow-md "
            id="title"
            type="text"
            name="title"
            placeholder="Title your todo"
            required
          />
        </div>
      </div>
    </form>
  );
};

export default TodoForm;
