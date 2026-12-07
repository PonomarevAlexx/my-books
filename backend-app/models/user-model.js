import { Schema, model } from "mongoose";

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    isActivated: { type: Boolean, default: false },
    activationLink: { type: String },
    readBooks: [
        {
            bookId: { type: Schema.Types.ObjectId, ref: "Book" },
            readAt: { type: Date, default: Date.now },
            rating: Number,
        },
    ],
});

export const UserModel = model("User", UserSchema);
