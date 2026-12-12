import { Router } from "express";
import { getCards, createCard, likeCard, dislikeCard } from "../controllers/cards.js";

const cardsRouter = Router();

cardsRouter.get("/", getCards);
cardsRouter.post("/", createCard);
cardsRouter.put("/:id/likes", likeCard);
cardsRouter.delete("/:id/likes", dislikeCard);

export { cardsRouter };