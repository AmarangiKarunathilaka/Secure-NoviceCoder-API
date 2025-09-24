import {catchAsyncError} from "../middlewars/catchAsyncError.js";
import PlaylistModel from "../models/PlaylistModel.js";
import ErrorHandler from "../utils/errorHandler.js";
import {Course} from "../models/Course.js";


export const addToPlaylist = catchAsyncError(async (req, res, next) => {
    const auth0UserId = req.auth.sub;

    let userPlaylist = await PlaylistModel.findOne({createdById: auth0UserId});

    if (!userPlaylist) {
        userPlaylist = await PlaylistModel.create({
            createdById: auth0UserId,
            playlist: [],
        });
    }

    const course = await Course.findById(req.body.id);
    if (!course) return next(new ErrorHandler("Invalid Course Id", 404));

    // Check if course already exists
    const itemExist = userPlaylist.playlist.find(
        (item) => item.course.toString() === course._id.toString()
    );

    if (itemExist) return next(new ErrorHandler("Item Already Added", 409));

    // Add new item
    userPlaylist.playlist.push({
        course: course._id,
        poster: course.poster?.url,
    });

    await userPlaylist.save();

    res.status(200).json({
        success: true,
        message: "Added to playlist",
    });
});


export const getUserPlaylist = catchAsyncError(async (req, res, next) => {
    const auth0UserId = req.auth.sub;

    const userPlaylist = await PlaylistModel.findOne({createdById: auth0UserId})
        .populate("playlist.course", "title description poster");

    if (!userPlaylist) {
        return next(new ErrorHandler("No playlist found for this user", 404));
    }

    res.status(200).json({
        success: true,
        playlist: userPlaylist.playlist,
    });
});


export const removeFromPlaylist = catchAsyncError(async (req, res, next) => {
    const auth0UserId = req.auth.sub;

    const userPlaylist = await PlaylistModel.findOne({createdById: auth0UserId});
    if (!userPlaylist) return next(new ErrorHandler("Playlist not found", 404));

    const course = await Course.findById(req.query.id);
    if (!course) return next(new ErrorHandler("Invalid Course Id", 404));

    // Filter out the course
    userPlaylist.playlist = userPlaylist.playlist.filter(
        (item) => item.course.toString() !== course._id.toString()
    );

    await userPlaylist.save();

    res.status(200).json({
        success: true,
        message: "Removed From Playlist",
    });
});
