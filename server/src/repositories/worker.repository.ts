import { PrismaClient } from "../../generated/prisma/client.ts";
import { Worker } from "../utils/Worker.ts";
import { WorkerDTO } from "../utils/Worker DTO.ts"
import { PrismaPlanetScale } from "@prisma/adapter-planetscale";
import { fetch as undiciFetch } from "undici"; // Only for Node.js <18

const adapter = new PrismaPlanetScale({
  url: process.env.DATABASE_URL,
  fetch: undiciFetch,
});
const prisma = new PrismaClient({ adapter });

export const createWorker = async (worker: Worker): Promise<Worker> => {
  return await prisma.worker.create({data:{...worker}})
};

export const loginWorker = async (workerDTO:WorkerDTO): Promise<Worker> => {
  return await prisma.worker.findFirstOrThrow({where:{AND:{nickName:workerDTO.nickName,password:workerDTO.password}}})

};
