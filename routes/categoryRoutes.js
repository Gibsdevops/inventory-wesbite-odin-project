const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../controllers/categoryController");

// READ
categoryRouter.get("/", categoryController.categoryList);
categoryRouter.get("/:id", categoryController.categoryDetail);

// CREATE
categoryRouter.get("/create/new", categoryController.categoryCreateGet);
categoryRouter.post("/create/new", categoryController.categoryCreatePost);

// UPDATE
categoryRouter.get("/:id/update", categoryController.categoryUpdateGet);
categoryRouter.post("/:id/update", categoryController.categoryUpdatePost);

// DELETE
categoryRouter.post("/:id/delete", categoryController.categoryDeletePost);

module.exports = categoryRouter;
