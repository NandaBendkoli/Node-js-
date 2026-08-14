import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
    model: {
        type: String,
        required: true,
        unique: true
    },
    sequence: {
        type: Number,
        default: 100000
    }
});

const counterModel = mongoose.model("counter", counterSchema);

export default counterModel;