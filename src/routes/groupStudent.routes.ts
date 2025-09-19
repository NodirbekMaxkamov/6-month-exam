import { Router } from "express";
import { createGroupStudent, getGroupStudents, getGroupStudent, updateGroupStudent, deleteGroupStudent } from "../controllers/groupStudent.controller.js";

const router = Router();

router.post("/", createGroupStudent);
router.get("/", getGroupStudents);
router.get("/:id", getGroupStudent);
router.put("/:id", updateGroupStudent);
router.delete("/:id", deleteGroupStudent);

export default router;
