import express from "express";
import {
  fetch,
  create,
  getallUsers,
  upDate,
  deleteUser,
} from "../controller/userController.js";

const route = express.Router();
route.get("/fetch", fetch);
route.post("/create", create);
route.get("/UsersList", getallUsers);
route.put("/update/:id", upDate);
route.put("/delete/:id", deleteUser);

export default route;
