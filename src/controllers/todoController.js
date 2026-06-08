import todoSchema from "../models/todoSchema.js";

//createTodo
export const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTodo = await todoSchema.create({ title, description, userId: req.userId });
        return res.status(201).json({
            success: true,
            message: "Todo created!",
            data: newTodo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};

//getTodo
export const getAllTodo = async (req, res) => {

    try {
        const allTodo = await todoSchema.find({ userId: req.userId })

        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully!",
            data: allTodo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};

//deleteTodo
export const deleteTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const user = await todoSchema.findOneAndDelete({ _id: todoId, userId: req.userId });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User don't exists"
            });
        };

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};