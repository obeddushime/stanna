import express from "express";
import{
    InsertStockIn,
    getStockIn,
    getStockInById,
    putStockIn,
    deleteStockIn,
} from "../Controllers/ControllersStockIn.js";

const router = express.Router();

router.post("/", InsertStockIn);
router.get("/", getStockIn);
router.get("/:id", getStockInById);
router.put("/:id", putStockIn);
router.delete("/:id", deleteStockIn);

export default router;
