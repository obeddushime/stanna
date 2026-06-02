import express from "express";
import{
    insertSparePart,
    getSparePart,
    getSparePartById,
    deleteSparePartById,
    putSparePartById,
} from "../Controllers/ControllersSparePart.js";

const router = express.Router();

router.post("/", insertSparePart );
router.get("/", getSparePart); 
router.get("/:id", getSparePartById);
router.delete("/:id", deleteSparePartById);
router.put("/:id", putSparePartById);

export default router;