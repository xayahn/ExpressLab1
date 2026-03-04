const students = require('../data/students');


const getAllStudents = (req, res) => {
  res.status(200).json(students);
};


const getStudentById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found.`,
    });
  }

  res.status(200).json({
    success: true,
    data: student,
  });
};

module.exports = { getAllStudents, getStudentById };