import mongoose from "mongoose";

const cardImageUrlRegex = /^https?:\/\/(?:www\.)?(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[a-zA-Z0-9._~:/?%#[\]@!$&'()*+,;=-]*)?$/;

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minLength: 2,
    maxLength: 30
  },
  link: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) => cardImageUrlRegex.test(value),
      message: "Ingresa un URL valida"
    }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  likes: [{type: mongoose.Schema.Types.ObjectId, ref: "User"}],
  createdAt: {
    type: Date,
    default: Date.now()
  }
});

const Card = mongoose.model("Card", cardSchema);

export default Card;
