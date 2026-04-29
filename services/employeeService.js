const db = require("../config/db");

exports.addEmployeeService = (data, cb) => {
  const sql = `
    INSERT INTO employees (name, email, password, role, image, public_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [data.name, data.email, data.password, data.role, data.image, data.public_id], cb);
};  

exports.getEmployeesService = (filters, cb) => {
  const { page, limit, search, role } = filters;
  
  let sql = "SELECT * FROM employees WHERE 1=1";
  let queryParams = [];

  if (role) {
    sql += " AND role = ?";
    queryParams.push(role);
  }

  if (search) {
    sql += " AND (email LIKE ? OR name LIKE ?)";
    queryParams.push(`%${search}%`, `%${search}%`);
  }

  // LIMIT 5 ka logic yahan apply ho raha hai
  const limitVal = Number(limit);
  const offsetVal = (Number(page) - 1) * limitVal;

  sql += ` LIMIT ${limitVal} OFFSET ${offsetVal}`;

  db.query(sql, queryParams, cb);
};

exports.updateEmployeeService = (id, data, cb) => {
  let sql = "UPDATE employees SET name=?, email=?, role=?";
  let params = [data.name, data.email, data.role];

  if (data.image) {
    sql += ", image=?, public_id=?";
    params.push(data.image, data.public_id);
  }

  sql += " WHERE id=?";
  params.push(id);

  db.query(sql, params, cb);
};

exports.deleteEmployeeService = (id, cb) => {
  db.query("DELETE FROM employees WHERE id=?", [id], cb);
};