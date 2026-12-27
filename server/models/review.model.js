import mongoose from "mongoose";

const reviewSchema =  new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        name: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        image: {
            type: String,
        },
    },
    { timeseries: true },
);

const ReviewModel = mongoose.models.Review || mongoose.model("Review", reviewSchema);

export default ReviewModel;