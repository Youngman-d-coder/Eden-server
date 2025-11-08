import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  password: string;
  role: "Admin" | "Artist" | "Viewer";
}

const UserSchema: Schema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Admin", "Artist", "Viewer"], default: "Viewer" },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
