import { getMessages, getUsersForSidebar, markMessageAsSeen, sendMessage } from "../Controllers/messageController.js";
import express from "express";
import { protectRoute } from "../middleware/auth.js";

const messagerouter= express.Router();

messagerouter.get("/users",protectRoute,getUsersForSidebar)
messagerouter.get("/:id",protectRoute,getMessages)
messagerouter.put("/mark/:id",protectRoute,markMessageAsSeen)
messagerouter.post("/send/:id", protectRoute, sendMessage)

export default messagerouter;