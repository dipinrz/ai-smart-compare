import express, { Request, Response } from "express";
// import userRoutes from "./routes/userRoutes";

import productRoute from "./routes/product-route";
import compareBagRoute from "./routes/compare-bag-route";
const app = express();
app.use(express.json());

app.use("/api/products", productRoute);
app.use("/api/compare-bags", compareBagRoute);
app.get("/", (req: Request, res: Response) => {
  res.send("API is running...");
});

export default app;
