const express = require("express");
const path = require("path");
const db = require("./db/queries");

const categoryRouter = require("./routes/categoryRoutes");
const phoneRouter = require("./routes/phoneRoutes");

const app = express();

// view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

// HOME ROUTE (no index.js needed)
app.get("/", async (req, res) => {
  const categories = await db.getAllCategories();
  res.render("index", {
    title: "Phone Inventory",
    categories,
  });
});

// routes
app.use("/categories", categoryRouter);
app.use("/phones", phoneRouter);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

module.exports = app;
