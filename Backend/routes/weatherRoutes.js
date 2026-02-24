import express from "express";
import { getWeather } from "../controllers/weatherController.js";

const router = express.Router();

// Routes for weather
router.get("/:city", getWeather);

export default router;