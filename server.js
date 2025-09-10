import express from "express";
import cors from "cors";
import employeeRoute from "./routes/employeeRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // allow React dev server OR use app.use(cors()) for all
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/employee", employeeRoute);

app.use(notFound);
app.use(errorHandler)

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));