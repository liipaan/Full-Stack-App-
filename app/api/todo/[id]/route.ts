import connectToDatabase from "@/app/lib/db";
import todoModel from "@/app/models/todoModel";
import { NextRequest, NextResponse } from "next/server";

interface Params {
  id: string;
}
export async function PUT(req: NextRequest, { params }: { params: Params }) {
  await connectToDatabase();
  const isDone = await req.json();
  const updatedTodo = await todoModel.findByIdAndUpdate(
    params.id,
    { isDone },
    { new: true }
  );

  if (!updatedTodo)
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });

  return NextResponse.json(updatedTodo, { status: 201 });
}
export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  await connectToDatabase();
  
  const deletedTodo = await todoModel.findByIdAndDelete(
    params.id,
    
  );

  if (!deletedTodo)
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });

  return NextResponse.json(deletedTodo, { status: 201 });
}
