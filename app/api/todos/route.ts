import { connectDB } from "@/libs/db";
import { sendResponse } from "@/libs/response";
import { Todo } from "@/models/todo";
import { NextResponse } from "next/server";


// GET /api/todos
export async function GET() {
  try {
    await connectDB();
    const todos = await Todo.find();
    return sendResponse({ success: true, message: "Todos fetched", data: todos });
  } catch (error: any) {
    return sendResponse({ success: false, message: error.message, data: null }, 500);
  }
}

// POST /api/todos
export async function POST(req: Request) {
  try {
    await connectDB();
    const { title, description } = await req.json();

    if (!title || !description) {
      return sendResponse({ success: false, message: "All fields are required", data: null }, 400);
    }

    const newTodo = await Todo.create({ title, description });
    return sendResponse({ success: true, message: "Todo created", data: newTodo }, 201);
  } catch (error: any) {
    return sendResponse({ success: false, message: error.message, data: null }, 500);
  }
}

// PATCH /api/todos
export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, completed } = await req.json();

    if (!id) return sendResponse({ success: false, message: "Todo ID required", data: null }, 400);

    const updatedTodo = await Todo.findByIdAndUpdate(id, { completed }, { new: true });

    if (!updatedTodo) return sendResponse({ success: false, message: "Todo not found", data: null }, 404);

    return sendResponse({ success: true, message: "Todo updated", data: updatedTodo });
  } catch (error: any) {
    return sendResponse({ success: false, message: error.message, data: null }, 500);
  }
}

// DELETE /api/todos
export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();

    if (!id) return sendResponse({ success: false, message: "Todo ID required", data: null }, 400);

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) return sendResponse({ success: false, message: "Todo not found", data: null }, 404);

    return sendResponse({
      success: true,
      message: "Todo deleted successfully",
      data: deletedTodo,
      deletedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return sendResponse({ success: false, message: error.message, data: null }, 500);
  }
}
