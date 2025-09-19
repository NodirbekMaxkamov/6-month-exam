import type { Request, Response } from "express";
import { GroupStudent } from "../models/groupStudent.model.js";

export const createGroupStudent = async (req: Request, res: Response) => {
  const record = await GroupStudent.create(req.body);
  res.json(record);
};

export const getGroupStudents = async (_: Request, res: Response) => {
  const records = await GroupStudent.findAll();
  res.json(records);
};

export const getGroupStudent = async (req: Request, res: Response) => {
  const record = await GroupStudent.findByPk(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  res.json(record);
};

export const updateGroupStudent = async (req: Request, res: Response) => {
  const record = await GroupStudent.findByPk(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  await record.update(req.body);
  res.json(record);
};

export const deleteGroupStudent = async (req: Request, res: Response) => {
  const record = await GroupStudent.findByPk(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  await record.destroy();
  res.json({ message: "Deleted" });
};
