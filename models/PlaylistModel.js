import mongoose from "mongoose";

const schema = new mongoose.Schema({
    createdById: {
        type: String,
        required: true,
    },

    playlist: [
        {
            course: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Course",
                required: true,
            },
            poster: {
                type: String,
            },
        },
    ],

    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const PlaylistModel = mongoose.model("Playlist", schema);
export default PlaylistModel;
