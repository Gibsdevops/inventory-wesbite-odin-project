const db = require("../db/queries");

/* =========================
   READ
   ========================= */

// Display list of all categories
async function categoryList(req, res) {
  const categories = await db.getAllCategories();
  res.render("categories/category_list", {
    title: "Phone Categories",
    categories,
  });
}

// Display details of one category + its phones
async function categoryDetail(req, res) {
  const categoryId = req.params.id;

  const category = await db.getCategoryById(categoryId);
  const phones = await db.getPhonesByCategory(categoryId);

  res.render("categories/category_detail", {
    title: category.name,
    category,
    phones,
  });
}

/* =========================
   CREATE
   ========================= */

// Show create category form
function categoryCreateGet(req, res) {
  res.render("categories/category_form", {
    title: "Create Category",
    category: null,
  });
}

// Handle create category form
async function categoryCreatePost(req, res) {
  const { name, description } = req.body;

  await db.createCategory(name, description);
  res.redirect("/categories");
}

/* =========================
   UPDATE
   ========================= */

// Show update form
async function categoryUpdateGet(req, res) {
  const category = await db.getCategoryById(req.params.id);

  res.render("categories/category_form", {
    title: "Update Category",
    category,
  });
}

// Handle update
async function categoryUpdatePost(req, res) {
  const { name, description } = req.body;

  await db.updateCategory(req.params.id, name, description);
  res.redirect("/categories");
}

/* =========================
   DELETE
   ========================= */

async function categoryDeletePost(req, res) {
  const phones = await db.getPhonesByCategory(req.params.id);
  if (phones.length > 0) {
    return res.send("Cannot delete category: it still has phones!");
  }
  await db.deleteCategory(req.params.id);
  res.redirect("/categories");
}

module.exports = {
  categoryList,
  categoryDetail,
  categoryCreateGet,
  categoryCreatePost,
  categoryUpdateGet,
  categoryUpdatePost,
  categoryDeletePost,
};
