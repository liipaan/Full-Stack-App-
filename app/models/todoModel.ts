import { Model } from "mongoose";
import { model, models, Schema } from "mongoose";

interface TodoDocument extends Document {
    title: string;
    isDone: boolean;
}


const todoSchema=new Schema({

title:{
    type: String,
   
},
isDone: {
    type: Boolean,
    default: false
}
},{timestamps: true})

const todoModel=models.Todo  || model("Todo", todoSchema)

export default todoModel as Model<TodoDocument>