import express from "express";

import {
    createUser,
    getUsers,
    updateUser,
    deleteUser
} from "../controller/user.controller.js";

const router = express.Router();

// POST - Create user
router.post("/", createUser);

// GET - Get all users
router.get("/", getUsers);

// PUT - Update user
router.put("/:id", updateUser);

// DELETE - Delete user
router.delete("/:id", deleteUser);

export default router;