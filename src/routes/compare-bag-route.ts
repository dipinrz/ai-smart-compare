import { Router } from "express";
import { compareBagController } from "../controllers/compare-controller";

const router = Router();
router.post("/", async (req, res) => {
  const resp = await compareBagController.create(req.body);

  res.send(resp);
});

router.get("/:id", async (req, res) => {
  const resp = await compareBagController.getById(req?.params?.id);
  res.send(resp);
});

router.get("/:id/ai/generate-insight", async (req, res) => {
  const resp = await compareBagController.generateInsight(req?.params.id);
  res.send(resp);
});
router.get("/", async (req, res) => {
  const resp = await compareBagController.getAll();
  res.send(resp);
});

router.put("/:id", async (req, res) => {
  const resp = await compareBagController.update(req?.params?.id, req?.body);
  res.send(resp);
});

router.delete("/:id", async (req, res) => {
  const resp = await compareBagController.remove(req?.params?.id);
  res.send(resp);
});

export default router;
