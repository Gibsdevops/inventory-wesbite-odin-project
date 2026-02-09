const db = require("../db/queries");

/* =========================
   READ
   ========================= */

// Display phone details
async function phoneDetail(req, res) {
  const phone = await db.getPhoneById(req.params.id);

  res.render("phones/phone_detail", {
    title: phone.name,
    phone,
  });
}

/* =========================
   CREATE
   ========================= */

// Show create phone form
async function phoneCreateGet(req, res) {
  const categories = await db.getAllCategories();

  res.render("phones/phone_form", {
    title: "Add Phone",
    categories,
    phone: null,
  });
}

// Handle create phone
async function phoneCreatePost(req, res) {
  const { name, price, description, category_id } = req.body;

  await db.createPhone(name, price, description, category_id);
  res.redirect("/categories");
}

/* =========================
   UPDATE
   ========================= */

async function phoneUpdateGet(req, res) {
  const phone = await db.getPhoneById(req.params.id);
  const categories = await db.getAllCategories();

  res.render("phones/phone_form", {
    title: "Update Phone",
    phone,
    categories,
  });
}

async function phoneUpdatePost(req, res) {
  const { name, price, description, category_id } = req.body;

  await db.updatePhone(
    req.params.id,
    name,
    price,
    description,
    category_id
  );

  res.redirect("/categories");
}

/* =========================
   DELETE
   ========================= */

async function phoneDeletePost(req, res) {
  await db.deletePhone(req.params.id);
  res.redirect("/categories");
}

module.exports = {
  phoneDetail,
  phoneCreateGet,
  phoneCreatePost,
  phoneUpdateGet,
  phoneUpdatePost,
  phoneDeletePost,
};
