import { addTask, getTask } from "../Controller/controller.js";
import express from "express";

const route = express.Router()

route.post("/addtask", addTask);
route.get("/gettask", getTask);

export default route