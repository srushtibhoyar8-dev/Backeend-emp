const {
  addEmployeeService,
  getEmployeesService,
  updateEmployeeService,
  deleteEmployeeService
} = require("../services/employeeService");

exports.addEmployee = (req, res) => {
  const { name, email, password, role } = req.body; 
  const image = req.file ? req.file.path : null;
  const public_id = req.file ? req.file.filename : null;

  addEmployeeService({ name, email, password, role, image, public_id }, (err) => {
    if (err) {
      console.error("ADD ERROR:", err);
      return res.status(500).json({ error: err.message || err });
    }
    res.json({ success: true, message: "Added", file: image });
  });
};

exports.getEmployees = (req, res) => {
  
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5; 
  const search = req.query.search || "";
  const role = req.query.role || "";

  getEmployeesService({ page, limit, search, role }, (err, data) => {
    if (err) {
      console.error("GET ERROR:", err);
      return res.status(500).json({ error: err.message || err });
    }
    res.json({ success: true, data });
  });
};

exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body; 

  const image = req.file ? req.file.path : null;
  const public_id = req.file ? req.file.filename : null;

  updateEmployeeService(
    id,
    { name, email, role, image, public_id }, 
    (err) => {
      if (err) {
        console.error("UPDATE ERROR:", err); 
        return res.status(500).json({ error: err.message || err });
      }
      res.json({ success: true, message: "Updated" });
    }
  );
};

exports.deleteEmployee = (req, res) => {
  deleteEmployeeService(req.params.id, (err) => {
    if (err) {
      console.error("DELETE ERROR:", err);
      return res.status(500).json({ error: err.message || err });
    }
    res.json({ success: true, message: "Deleted" });
  });
};