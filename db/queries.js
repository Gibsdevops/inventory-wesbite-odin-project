// db/queries.js

const pool = require("./pool");
//after intializing the pool 
//we use the query method to carrout the CRUD OPERATIONS

/* =========================
   CATEGORY QUERIES
   ========================= */

//read all the categories
//the function must be asynchronous
async function getAllCategories(){
    const { rows } = await pool.query(
        "SELECT * FROM phone_categories ORDER BY name"
    );
    return rows;
}

//get category ny id
async function getCategoryById(id){
    const { rows } = await pool.query(
        "SELECT * FROM phone_categories WHERE id = $1", [id]
    );
    return rows[0];
}

//create new category
async function createCategory(name, description){
    //insert just
    await pool.query(
    "INSERT INTO phone_categories (name, description) VALUES ( $1, $2)", 
    [name, description]

    );
}

// UPDATE: update category
async function updateCategory(id, name, description) {
  await pool.query(
    "UPDATE phone_categories SET name = $1, description = $2 WHERE id = $3",
    [name, description, id]
  );
}

// DELETE: delete category
async function deleteCategory(id) {
  await pool.query(
    "DELETE FROM phone_categories WHERE id = $1",
    [id]
  );
}

/* =========================
   PHONE QUERIES
   ========================= */

// READ: get all phones
async function getAllPhones() {
  const { rows } = await pool.query(`
    SELECT phones.*, phone_categories.name AS category_name
    FROM phones
    JOIN phone_categories
      ON phones.category_id = phone_categories.id
    ORDER BY phones.name
  `);
  return rows;
}

// READ: get phones by category
async function getPhonesByCategory(categoryId) {
  const { rows } = await pool.query(
    "SELECT * FROM phones WHERE category_id = $1 ORDER BY name",
    [categoryId]
  );
  return rows;
}

// READ: get one phone
async function getPhoneById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM phones WHERE id = $1",
    [id]
  );
  return rows[0];
}

// CREATE: add phone
async function createPhone(name, price, description, categoryId) {
  await pool.query(
    `INSERT INTO phones (name, price, description, category_id)
     VALUES ($1, $2, $3, $4)`,
    [name, price, description, categoryId]
  );
}

// UPDATE: update phone
async function updatePhone(id, name, price, description, categoryId) {
  await pool.query(
    `UPDATE phones
     SET name = $1,
         price = $2,
         description = $3,
         category_id = $4
     WHERE id = $5`,
    [name, price, description, categoryId, id]
  );
}

// DELETE: delete phone
async function deletePhone(id) {
  await pool.query(
    "DELETE FROM phones WHERE id = $1",
    [id]
  );
}

/* =========================
   EXPORTS
   ========================= */

module.exports = {
  // categories
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,

  // phones
  getAllPhones,
  getPhonesByCategory,
  getPhoneById,
  createPhone,
  updatePhone,
  deletePhone,
};