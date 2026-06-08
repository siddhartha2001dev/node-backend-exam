import express from "express";
import dotenv from "dotenv/config"
import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";

export const hashToken = async (req, res, next) => {

    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer")) {
            return res.status(401).json({
                success: false,
                message: "Token authorization invalid or not found!"
            });
        }
        else {
            const token = authHeader.split(" ")[1];
            console.log("Token:", token);
            jwt.verify(token, process.env.secretKey, async (err, decoded) => {
                console.log("decoded:", decoded);
                if (err) {
                    if (err.name === "TokenExpiredError") {
                        return res.status(401).json({
                            success: false,
                            message: "Token Expired"
                        })
                    } return res.status(401).json({
                        success: false,
                        messsage: "Invalid Token"
                    })

                }


                else {
                    const { id } = decoded;
                    const user = await userSchema.findById(id);

                    if (!user) {
                        return res.status(401).json({
                            success: false,
                            message: "User not found!"
                        })

                    }

                    req.userId = id;
                    next()
                };
            });
        };

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};