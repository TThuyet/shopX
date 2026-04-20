import express from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  getProductsById,
  updateProduct,
} from "../controller/product.controller.js";

const router = express.Router();

router.route("/").get(getProducts).post(createProduct);
router
  .route("/:id")
  .get(getProductsById)
  .put(updateProduct)
  .delete(deleteProduct);
export const productRoute = router;
