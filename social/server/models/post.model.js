import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    //user, medialink, mediaType, likes, comments, caption

    author: {
        ref: "user",
        type: mongoose.Schema.Types.ObjectId,
        required
    },

    mediaType:{
        type: String,
        enum: ['image', 'video'],
        required
    },

    mediaUrl: {
        type: String,
        required,
    },

    likes:[
        {
            ref: "user",
            type: mongoose.Schema.Types.ObjectId,

        },
    ],

    caption: {
        type: String,
        default: "",
    },

    comments:[

        {
            user: {
                ref: "user",
                type: mongoose.Schema.Types.ObjectId,
            },

            text: {
                type: String,
                required: true,
            },

            createdAt:{
                type: Date,
                default: Date.now(),
            }
        }
    ],


}, {timestamps: true})
 
const Post = mongoose.model("Post", postSchema)

export default Post