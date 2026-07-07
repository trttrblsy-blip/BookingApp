import { Worker } from "../utils/Worker.ts";
import { createWorker, loginWorker } from "../repositories/worker.repository.ts"
import { WorkerDTO } from "../utils/Worker DTO.ts";


export const loginWorkerM = async (workerDTO: WorkerDTO): Promise<Worker> => {
  return loginWorker(workerDTO);
};

export const createWorkerM = async (worker: Worker): Promise<Worker> => {
  return createWorker(worker);
};


