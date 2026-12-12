import express from "express";
import router from "./routes/index.js";
import { routeNotFound } from "./middleware/routeNotFound.js";
import { errorHandler } from "./middleware/error-handler.js";
import mongoose from "mongoose";

const app = express();
const PORT = 3000;

mongoose.connect("mongodb://127.0.0.1:27017/aroundb");

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.use((req, res, next) => {
  req.user = {
    _id: "6b1a005e367ebb6f0abe5f49"
  };

  next();
})

app.use(router);

app.use(routeNotFound);
app.use(errorHandler);

app.listen(PORT, () => {});
