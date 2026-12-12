import type { Request, Response } from "express";
import mongoose from "mongoose";
import Card from "../models/card.js";


const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({});
  const userId = req.user?._id;

  if (!cards) {
    throw Object.assign(new Error("No se encontraron tarjetas."), { statusCode: 404 });
  }

  const cardsWithIsLiked = cards.map((card) => ({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId)
  }));

  return res.send(cardsWithIsLiked);
}

const createCard = async (req: Request, res: Response) => {
  const card = await Card.create({
    name: req.body.name,
    link: req.body.link,
    owner: new mongoose.Types.ObjectId(req.user?._id)
  });

  const userId = req.user?._id;

  return res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId)
  });
}

const deleteCard = async (req: Request, res: Response) => {
  const { id } = req.params;

  const card = await Card.findByIdAndDelete(id);

  if (!card) {
    throw Object.assign(new Error("No se encontró una tarjeta con ese ID."), { statusCode: 404 });
  }

  const userId = req.user?._id;

  return res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId)
  });
}

const likeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: req.user?._id } },
    { new: true }
  );

  if (!card) {
    throw Object.assign(new Error("No se encontró una tarjeta con ese ID."), { statusCode: 404 });
  }

  const userId = req.user?._id;

  return res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId)
  });
}

const dislikeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: req.user?._id }},
    { new: true }
  );

  if (!card) {
    throw Object.assign(new Error("No se encontró una tarjeta con ese ID."), { statusCode: 404 });
  }

  const userId = req.user?._id;

  return res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId)
  });
}

export { getCards, createCard, deleteCard, likeCard, dislikeCard };