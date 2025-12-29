import mongoose, { mongo } from "mongoose";

 interface TodoDocument extends Document{
  title: string;
  description: string;
  completed: boolean;
}

const toDoSchema = new mongoose.Schema<TodoDocument>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    completed: { type: Boolean, default: false },  
},{
    timestamps: true
})

export const Todo = mongoose.models.Todo || mongoose.model<TodoDocument>("Todo", toDoSchema);