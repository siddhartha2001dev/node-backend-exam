import express from "express";
import { hashToken } from "../middleware/hashToken.js";
import { createTodo, deleteTodo, getAllTodo } from "../controllers/todoController.js";

const todoRoute = express.Router();

todoRoute.post("/create", hashToken, createTodo);
todoRoute.get("/get", hashToken, getAllTodo);
todoRoute.delete("/del/:id", hashToken, deleteTodo);



export default todoRoute;