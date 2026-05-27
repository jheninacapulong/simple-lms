const prisma = require("../prisma/prismaClient");

// GET ALL LEARNERS (SAFE)
exports.getLearners = async (req, res) => {
  try {
    const learners = await prisma.learner.findMany({
      include: {
        enrollments: true,
      },
    });

    res.json(learners);
  } catch (error) {
    console.error("LEARNERS ERROR:", error);
    res.status(500).json({ error: "Failed to load learners" });
  }
};