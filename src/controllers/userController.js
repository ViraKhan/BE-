import createHttpError from "http-errors";
import { saveFileToCloudinary } from "../utils/saveFileToCloudinary.js";
import { User } from "../models/user.js";
import { Tool } from "../models/tool.js";

// Поточний користувач
export const getCurrentUser = async (req, res) => {
  const userId = req.user._id;

  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw createHttpError(404, "User not found");
  }

  res.status(200).json(user);
};

// Публічний профіль за ID
export const getPublicUserById = async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId).select(
    "name avatar bio country"
  );

  if (!user) {
    throw createHttpError(404, "User not found");
  }

  res.status(200).json(user);
};
// Інструменти користувача
export const getUserTools = async (req, res) => {
  const { userId } = req.params;

  const tools = await Tool.find({ owner: userId });

  res.status(200).json(tools);
};

// Оновлення аватара користувача
export const updateUserAvatar = async (req, res) => {
console.log(req.file);
if(!req.file) {
  throw createHttpError(400, "No file");
}
const result = await saveFileToCloudinary(req.file.buffer);
console.log(result);


const updatedUser = await User.findByIdAndUpdate(
  req.user._id,
  { avatar: result.secure_url },
  { new: true }
);

res.status(200).json({ url: updatedUser.avatar });
};

