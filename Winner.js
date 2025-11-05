import mongoose from "mongoose";

const winnerSchema = new mongoose.Schema({
  name: String,
  sport: String,
  position: String,
  image: String
});

export default mongoose.model("Winner", winnerSchema);
