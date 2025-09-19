import { Router } from "express";
import { createGroup, getGroups, getGroup, updateGroup, deleteGroup } from "../controllers/group.controller.js";

const router = Router();

router.post("/", createGroup);
router.get("/", getGroups);
router.get("/:id", getGroup);
router.put("/:id", updateGroup);
router.delete("/:id", deleteGroup);

export default router;
