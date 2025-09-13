import express from "express";
import {
  getProfile,
  createProfile,
  updateProfile,
  getProjectsBySkill,
  search,
} from "../controllers/profileController.js";

const router = express.Router();

router.get("/profile", getProfile);
router.post("/profile", createProfile);
router.put("/profile", updateProfile);
router.get("/projects", getProjectsBySkill);
router.get("/search", search);

export default router;
