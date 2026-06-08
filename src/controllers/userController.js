import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv/config";
import jwt from "jsonwebtoken";

//register
export const registerUser = async (req, res) => {

    try {
        const { userName, email, password } = req.body;
        const existing = await userSchema.findOne({ email });

        if (existing) {
            return res.status(401).json({
                success: false,
                message: "Account already exists"
            });
        };

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = await userSchema.create({ userName, email, password: hashPassword });
        return res.status(200).json({
            success: true,
            message: "User registered successfully!",
            data: newUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};

//logIn
export const userLogIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userSchema.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        else {
            const matchedPassword = await bcrypt.compare(password, user.password);
            if (matchedPassword) {

                const accessToken = jwt.sign({ id: user._id }, process.env.secretKey, { expiresIn: "7Days" });

                user.isLoggedIn = true;
                await user.save();

                return res.status(200).json({
                    success: true,
                    message: "Login successful!",
                    data: user,
                    accessToken: accessToken
                });

            } else if (!matchedPassword) {
                return res.status(401).json({
                    success: false,
                    message: "Mismatch credentials"
                });
            };
        };
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};