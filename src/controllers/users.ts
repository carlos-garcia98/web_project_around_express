import type { Request, Response } from "express";
import User from "../models/user.js";

const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});

  if (!users) {
    throw Object.assign(new Error("No se encontraron usuarios."), { statusCode: 404 });
  }

  return res.send(users);
}

const getCurrentUser = async (req: Request, res: Response) => {
  const currentUser = req.user?._id;

  const user = await User.findById(currentUser);

  if (!user) {
    throw Object.assign(new Error("No se encontró un usuario con ese ID."), { statusCode: 404 });
  }

  return res.send(user);
}

const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;

  const user = await User.findById(id);

  if (!user) {
    throw Object.assign(new Error("No se encontró un usuario con ese ID."), { statusCode: 404 });
  }

  return res.send(user);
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

  if (!user) {
    throw Object.assign(new Error("No se encontró un usuario con ese ID."), { statusCode: 404 });
  }

  return res.send(user);
}

const updateUserAvatar = async (req: Request, res: Response) => {
  const currentUser = req.user?._id;

  const user = await User.findByIdAndUpdate(
    currentUser,
    { avatar: req.body.avatar },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw Object.assign(new Error("No se encontró un usuario con ese ID."), { statusCode: 404 });
  }

  return res.send(user);
}

export { getUsers, getUserById, createUser, getCurrentUser, updateUser, updateUserAvatar };