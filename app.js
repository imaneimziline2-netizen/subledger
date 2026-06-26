import express from "express"
import userRoutes from "./routes/userRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/subscriptions", subscriptionRoutes);

export default app