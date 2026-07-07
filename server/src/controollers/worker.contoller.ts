import express from "express";
import { createWorkerM, loginWorkerM } from "../managers/worker.manager";


export const posthWorker = async (req: any, res: any) => {
  const response = await createWorkerM(req.bady);
  return res.send(response);
};
export const loginWorker = async (req: any, res: any) => {
  const response = await loginWorkerM(req.bady);
  return res.send(response);
};
