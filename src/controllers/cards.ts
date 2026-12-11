import type { Request, Response } from "express";
import mongoose from "mongoose";
import Card from "../models/card.js";


const getCards = async (req: Request, res: Response) => {
  try {
    const data = await Card.find({});
    return res.send(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      "message": "An error has occurred on the server"
    });
  }
}

const createCard = async (req: Request, res: Response) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(String(req.user?._id))) {
      return res.status(400).send({message: "Invalid ID"});
    }

    const card = Card.create({
      name: req.body.name,
      link: req.body.link,
      owner: new mongoose.Types.ObjectId(req.user?._id)
    });

    return res.send(card);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      "message": "An error has ocurred on the server"
    });
  }
}

export { getCards, createCard };