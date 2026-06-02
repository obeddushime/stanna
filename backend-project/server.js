import express from "express";
import cors from "cors";
import "./config/db.js";
import SparePartRoutes from "./Routes/SparePartRoutes.js";
import StockInRoutes from "./Routes/StockInRoutes.js";
import StockOutRoutes from "./Routes/StockOutRoutes.js";
import loginAndSignUpRoutes from "./Routes/loginAndSignUpRoutes.js";


const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use("/SparePart", SparePartRoutes);
app.use("/StockIn", StockInRoutes);
app.use("/StockOut", StockOutRoutes);
app.use("/auth", loginAndSignUpRoutes);

app.listen(5000, () => {
  console.log(`Server is running on http://localhost:${5000}`);
});
