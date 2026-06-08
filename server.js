import express from "express"
import dbConnect from "./src/config/dbConnect.js";
import userRoute from "./src/routes/userRouter.js";
import todoRoute from "./src/routes/todoRouter.js";

const app = express();
const port = process.env.PORT;

dbConnect()

app.use(express.json());
app.use("/user", userRoute);
app.use("/todo", todoRoute);

app.listen(port, () => {
    console.log(`Server running at: ${port}`);
});