import mongoose, { Schema, Document } from "mongoose";
export interface User extends Document {
  email: string;
  password: string;
  username: String;
  islogin: boolean;
  address: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
}
const UserSchema: Schema<User> = new Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please fill a valid email address",
    ],
  },
  password: {
    type: String,
    required: [true, "Password is rewquired"],
  },
  islogin: {
    type: Boolean,
    default: false,
  },
  address: {
    type: String,
  },
  verifyCode: {
    type: String,
    required: [true, "Verify code is required "],
  },
  verifyCodeExpiry: {
    type: Date,
    required: [true, "Verify code Expiry  is required  "],
  },
});
const UserModel =
  (mongoose.models.User as mongoose.Model<User>) ||
  mongoose.model<User>("user", UserSchema);
