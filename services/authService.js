const db = require("../config/db");

// SIGNUP (WITH IMAGE + ERROR SAFE)
const signupService = (name, email, password, image, public_id, cb) => {
  const sql = `
    INSERT INTO employees (name, email, password, image, public_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, password, image, public_id], (err, result) => {
    if (err) return cb(err, null);

    cb(null, {
      id: result.insertId,
      name,
      email,
      image,
      public_id,
    });
  });
};
// LOGIN (OPTIONAL PASSWORD CHECK ADD)
const loginService = (email, password, cb) => {
  const sql = "SELECT * FROM employees WHERE email = ?";

  db.query(sql, [email], (err, results) => {
    if (err) return cb(err, null);

    if (results.length === 0) {
      return cb(null, { message: "User not found" });
    }

    const user = results[0];

    // ⚠️ simple password check (later use bcrypt)
    if (user.password !== password) {
      return cb(null, { message: "Invalid password" });
    }

    cb(null, user);
  });
};

// EXPORT
module.exports = {
  signupService,
  loginService,
};