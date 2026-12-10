import type { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../models/user.js";

const getUsers = async (req: Request, res: Response) => {
  try {
    const data = await User.find({});
    return res.send(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      "message": "An error has occurred on the server"
    });
  }
}

const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(String(id))) {
      return res.status(400).send({message: "Invalid ID"});
    }

    const data = await User.findById(id);

    if (!data) {
      return res.status(404).send({message: "User ID not found"})
    }

    return res.send(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      "message": "An error has occurred on the server"
    });
  }
}

const createUser = async (req: Request, res: Response) => {
  try {
    const user = await User.create({
      name: req.body.name,
      about: req.body.about,
      avatar: req.body.avatar
    });

    return res.status(201).send(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      "message": "An error has occurred on the server"
    });
  }
}

export { getUsers, getUserById, createUser };
