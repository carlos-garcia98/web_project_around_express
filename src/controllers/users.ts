import type { Request, Response } from "express";
import User from "../models/user.js";

const getUsers = async (req: Request, res: Response) => {
  const data = await User.find({});

  if (!data) {
    throw Object.assign(new Error("No users were found"), { statusCode: 404 });
  }

  return res.send(data);
}

const getCurrentUser = async (req: Request, res: Response) => {
  const currentUser = req.user?._id;

  const data = await User.findById(currentUser);

  if (!data) {
    throw Object.assign(new Error("A user with that ID has not been found"), { statusCode: 404 });
  }

  return res.send(data);
}

const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;

  const data = await User.findById(id);

  if (!data) {
    throw Object.assign(new Error("A user with that ID has not been found"), { statusCode: 404 });
  }

  return res.send(data);
}

const createUser = async (req: Request, res: Response) => {
  const user = await User.create({
    name: req.body.name,
    about: req.body.about,
    avatar: req.body.avatar
  });

  return res.status(201).send(user);
}

const updateUser = async (req: Request, res: Response) => {
  const currentUser = req.user?._id;

  const user = await User.findByIdAndUpdate(
    currentUser,
    {
      name: req.body.name,
      about: req.body.about
    },
    { new: true, runValidators: true }
  );

  return res.send(user);
}

const updateUserAvatar = async (req: Request, res: Response) => {
  const currentUser = req.user?._id;

  const user = await User.findByIdAndUpdate(
    currentUser,
    { avatar: req.body.avatar },
    { new: true, runValidators: true }
  );

  return res.send(user);
}

export { getUsers, getUserById, createUser, getCurrentUser, updateUser, updateUserAvatar };