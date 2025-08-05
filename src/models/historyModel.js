import { prisma } from "../config/db.js";

const getHistoryModel = async (userId) => {
  return await prisma.prediction.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export { getHistoryModel };
