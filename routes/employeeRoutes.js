import express from "express";
import upload from "../config/multer.js";
import { addEmployee, deleteEmployee, getEmployee, getEmployeeById, updateEmployee } from "../controllers/empoyee.js";

const router = express.Router();

router.get("/", getEmployee);
router.post("/", upload.single("profileImg"), addEmployee);
router.route("/:id").get(getEmployeeById).delete(deleteEmployee).put(upload.single("profileImg"), updateEmployee);;

export default router;