import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({

    taskId: {
        type: String,

    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["PENDING", "PROGRESS", "COMPLETED"],
        default: "PENDING"
    },
    priority: {
        type: String,
        enum: ["LOW", "HIGH", "MEDIUM"],
        default: "LOW"
    },
    dueDate: {
        type: Date
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const taskModel = mongoose.model("task", taskSchema);

export default taskModel;