const prisma = require("../prisma/prismaClient");

// GET ALL COURSES
exports.getCourses = async (req, res) => {
  const courses = await prisma.course.findMany();
  res.json(courses);
};

// GET SINGLE COURSE (WITH MODULES + LESSONS)
exports.getCourseById = async (req, res) => {
  const { id } = req.params;

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      modules: {
        include: {
          lessons: true,
        },
      },
    },
  });

  res.json(course);
};

// CREATE COURSE
exports.createCourse = async (req, res) => {
  const { title, description } = req.body;

  const course = await prisma.course.create({
    data: { title, description },
  });

  res.json(course);
};

// UPDATE COURSE
exports.updateCourse = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  const updated = await prisma.course.update({
    where: { id },
    data: { title, description },
  });

  res.json(updated);
};

// DELETE COURSE
exports.deleteCourse = async (req, res) => {
  const { id } = req.params;

  await prisma.course.delete({
    where: { id },
  });

  res.json({ message: "Course deleted" });
};