import { Router } from "express";
import { productController } from "../controllers/product-controller";

const router = Router();

router.post("/", async (req, res) => {
  const resp = await productController.create(req.body);
  res.send(resp);
});

router.get("/:id", async (req, res) => {
  const resp = await productController.getById(req.params.id);
  res.send(resp);
});

router.get("/", async (req, res) => {
  const resp = await productController.getAll();
  console.log("response", resp);
  res.send(resp);
});

router.put("/:id", async (req, res) => {
  const resp = await productController.update(req.params.id, req.body);
  res.send(resp);
});

router.delete("/:id", async (req, res) => {
  const resp = await productController.remove(req.params.id);
  res.send(resp);
});

export default router;
