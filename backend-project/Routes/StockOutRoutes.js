import express from "express";
import{
    insertStockOut,
    getStockOut,
    getStockOutById,
    putStockOut,
    deleteStockOutById,
} from "../Controllers/ControllersStockOut.js";

const router = express.Router();

router.post("/", insertStockOut);
router.get("/", getStockOut);
router.get("/:id", getStockOutById);
router.put("/:id", putStockOut);
router.delete("/:id", deleteStockOutById);

export default router;