import prisma from "../prisma.js";
import asyncHandler from "../middleware/asyncHandler.js";
export const addEmployee = asyncHandler(async (req, res) => {

  const { name, emp_id, department, designation, project, type, status } = req.body;
  const profileImg = req.file ? req.file.path : null;

  const existingEmployee = await prisma.employee.findUnique({
    where: { emp_id },
  });

  if (existingEmployee) {
    res.status(400);
    throw new Error("Employee ID already used");
  }
  const newEmployee = await prisma.employee.create({
    data: { name, emp_id, department, designation, project, type, status, profileImg },
  });
  res.status(201).json(newEmployee);

})

export const getEmployee = asyncHandler(async (req, res) => {
  const employees = await prisma.employee.findMany();

  if (!employees) {
    res.status(404);
    throw new Error("Employee not found")
  }
  res.json(employees);
});

export const getEmployeeById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const employee = await prisma.employee.findUnique({
    where: { id },
  });

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  res.status(200).json(employee);
});

export const deleteEmployee = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedEmployee = await prisma.employee.delete({
    where: { id },
  });

  res.status(200).json(deletedEmployee);
});

export const updateEmployee = asyncHandler(async (req, res) => {
  const { id } = req.params;
  console.log("hii");
  
  const { name, emp_id, department, designation, project, type, status } = req.body;
  const profileImg = req.file ? req.file.path : undefined;

  if (emp_id) {
    const existingEmployee = await prisma.employee.findUnique({
      where: { emp_id },
    });
    console.log(existingEmployee);
    
    if (existingEmployee && existingEmployee.id !== id) {
      res.status(400);
      throw new Error("Employee ID already used")
    }
  }

  const updatedEmployee = await prisma.employee.update({
    where: { id },
    data: {
      name,
      emp_id,
      department,
      designation,
      project,
      type,
      status,
      ...(profileImg && { profileImg }),
    },
  });

  res.status(200).json(updatedEmployee);
});