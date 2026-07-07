import express from "express";
import { getRoomsM, postRoomM } from "../managers/room.manager";

export const getRooms = async (req: any, res: any) => {
  const response = await getRoomsM(req.bady);
  return res.send(response);
};

export const postRoom = async (req: any, res: any) => {
  const response = await postRoomM(req.bady);
  return res.send(response);
};
