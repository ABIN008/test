const express = require("express");
const routes = express.Router();

const empController = require("../controller/employee.controller");

routes.post("/add", empController.createEmployee);

routes.put("/:id",empController.updateEmployee);

routes.get("/list/:id",empController.getEmployeeById)

module.exports = routes;