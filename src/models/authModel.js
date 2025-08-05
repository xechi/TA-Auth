import { prisma } from "../config/db.js";

const registrationAuthModel = async (name, email, hashedPassword) => {
  return prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });
};

const loginAuthModel = async (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

const logoutAuthModel = async (token) => {
  return prisma.blacklist.create({
    data: {
      token,
    },
  });
};

const tokenBlacklistedModel = async (token) => {
  return prisma.blacklist.findUnique({
    where: { token },
  });
};

export {
  registrationAuthModel,
  loginAuthModel,
  logoutAuthModel,
  tokenBlacklistedModel,
};
