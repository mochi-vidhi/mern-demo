import { User } from "../Models/user.model.js";

export const createUser = async (req, res) => {
    try {
        const { name, email, role, status } = req.body || {};

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const user = await User.create({
            name,
            email,
            role,
            status
        });

        res.status(201).json({
            message: "User created successfully",
            data: user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });

        res.status(200).json({
            data: users
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
