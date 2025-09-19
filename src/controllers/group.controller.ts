import type { Request,Response } from "express";
import { Group } from "../models/group.model.js";

export const createGroup = async (req: Request, res: Response) => {
  const group = await Group.create(req.body);
  res.json(group);
};

export const getGroups = async (_: Request, res: Response) => {
  const groups = await Group.findAll();
  res.json(groups);
};

export const getGroup = async (req: Request, res: Response) => {
  const group = await Group.findByPk(req.params.id);
  if (!group) return res.status(404).json({ message: "Group not found" });
  res.json(group);
};

export const updateGroup = async (req: Request, res: Response) => {
  const group = await Group.findByPk(req.params.id);
  if (!group) return res.status(404).json({ message: "Group not found" });
  await group.update(req.body);
  res.json(group);
};

export const deleteGroup = async (req: Request, res: Response) => {
  const group = await Group.findByPk(req.params.id);
  if (!group) return res.status(404).json({ message: "Group not found" });
  await group.destroy();
  res.json({ message: "Group deleted" });
};
