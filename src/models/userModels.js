import { prisma } from "../config/db.js";

const getUserModel = async (userId) => {
  return await prisma.user.findUnique({
    where: {
      userId: userId,
    },
    select: {
      name: true,
      email: true,
    },
  });
};

export { getUserModel };
