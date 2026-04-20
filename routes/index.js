import express from "express";
import { productRoute } from "./product.route.js";

const router = express.Router();

router.get("/status", (req, res) => {
  console.log("api running");
  res.status(200).json({ messgae: "api runiing" });
});

router.use("/products", productRoute);

export const API_v1 = router;
