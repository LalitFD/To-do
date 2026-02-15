import mongoose from "mongoose";

const ListSchema  = new mongoose.Schema({
    title: {
        type: String,
        retuired: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
    },
    status: {
        type: String,
        Enum: ["pending", "complete"],
        default: "pending"
    }
    , cretedAt: {
        type: Date,
        default: Date.now
    }
})


export const List = mongoose.model("List", ListSchema);
