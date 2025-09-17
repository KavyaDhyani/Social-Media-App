import mongoose from "mongoose";

const storySchema = new mongoose.Schema({

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required,
    },

    



}, {timestamps: true});

const Reel = mongoose.model("reel", storySchema)

export default Reel