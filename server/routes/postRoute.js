
import express from "express";

import { createPost,getPosts,getPost,updatePost,deletePost,toggleLike } from "../controllers/postController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createPost);
router.get("/", getPosts);
router.get("/:id", getPost);
router.put("/:id", protect, updatePost);



router.delete("/:id", protect, deletePost);

router.put("/:id/like", protect, toggleLike);

export default router;
