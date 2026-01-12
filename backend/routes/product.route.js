import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

// GET toate produsele
router.get("/", getAllProducts);

// POST creează un produs
router.post("/", createProduct);

// PUT actualizează un produs
router.put("/:id", updateProduct);

// DELETE șterge un produs
router.delete("/:id", deleteProduct);

export default router;
