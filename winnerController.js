import Winner from "../models/Winner.js";

export const getWinners = async (req, res) => {
  const winners = await Winner.find();
  res.json(winners);
};

export const addWinner = async (req, res) => {
  const newWinner = new Winner(req.body);
  await newWinner.save();
  res.json(newWinner);
};
