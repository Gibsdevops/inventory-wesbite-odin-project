const express = require("express");
const phoneRouter = express.Router();
const phoneController = require("../controllers/phoneController");

// READ
phoneRouter.get("/:id", phoneController.phoneDetail);

// CREATE
phoneRouter.get("/create/new", phoneController.phoneCreateGet);
phoneRouter.post("/create/new", phoneController.phoneCreatePost);

// UPDATE
phoneRouter.get("/:id/update", phoneController.phoneUpdateGet);
phoneRouter.post("/:id/update", phoneController.phoneUpdatePost);

// DELETE
phoneRouter.post("/:id/delete", phoneController.phoneDeletePost);

module.exports = phoneRouter;
