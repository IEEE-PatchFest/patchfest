import express from "express";
import storage from "../storage/index.js";
import {
  validateItemBody,
  validateIdParam
} from "../middlewares/validateRequest.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await storage.getAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", validateIdParam, async (req, res, next) => {
  try {
    const item = await storage.getById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

router.post("/", validateItemBody, async (req, res, next) => {
  try {
    const item = {
      id: Date.now().toString(),
      ...req.body
    };
    res.status(201).json(await storage.create(item));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", validateIdParam, validateItemBody, async (req, res, next) => {
  try {
    res.json(await storage.update(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", validateIdParam, async (req, res, next) => {
  try {
    res.json(await storage.remove(req.params.id));
  } catch (err) {
    next(err);
  }
});

export default router;
