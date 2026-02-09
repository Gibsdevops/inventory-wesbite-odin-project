const pool = require("./pool");

async function test() {
  const result = await pool.query("SELECT * FROM phone_categories");
  console.log(result.rows);
}

test();
