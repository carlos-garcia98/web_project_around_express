import type { Request, Response } from "express";
import mongoose from "mongoose";
import Card from "../models/card.js";


const getCards = async (req: Request, res: Response) => {
  const data = await Card.find({});

  if (!data) {
    throw Object.assign(new Error("No cards were found"), { statusCode: 404 });
  }

  return res.send(data);
}

const createCard = async (req: Request, res: Response) => {
  const card = Card.create({
    name: req.body.name,
    link: req.body.link,
    owner: new mongoose.Types.ObjectId(req.user?._id)
  });

  return res.send(card);
}

export { getCards, createCard };