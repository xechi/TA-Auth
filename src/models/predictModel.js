import { prisma } from "../config/db.js";

const savePredictionModel = async ({
  userId,
  news,
  prediction,
  confidence,
}) => {
  return await prisma.prediction.create({
    data: {
      userId,
      news,
      prediction,
      confidence,
    },
  });
};

export { savePredictionModel };
