import ReviewModel from "../models/review.model.js";
import uploadOnCloudinary from "../utils/uploadOnCloudinary.js";
import UserModel from "../models/user.model.js";

export const addReview = async (req, res) => {
    try {
        const { content, name } = req.body;
        let image;
        if (!content || !name ) {
            return res
            .status(400)
            .json({success: false, message: "All field are required" });
        }
        if (req.file ) {
            try {
                image = await uploadOnCloudinary(req.file.buffer, "review-images");
            } catch (error) {
                console.log(error, "error in image upload");
                return res
                .status(500)
                .json({success: false, message: "Internal server error" });
            }
        }

        const review = await ReviewModel.create({
            content,
            name,
            image,
        });

        return res.status(200).json({success: true, message: "Review added!"});

    } catch (error) {
        console.log(error , "error in add review");
        return res.status(500).json({success: false, message: "Internal server error"});
    }
};

// export const deleteReview = async (req, res) => {
//     try {
//         const userId = req.userId;
//         const reviewId = req.params.reviewId;

//         const user = await UserModel.findById(userId)
//         if(!user) {
//             return res
//             .status(404)
//             .json({ success: false, message: "User not found"});
//         }

//         const review = await ReviewModel.findByIdAndDelete(reviewId);
//         if(!review) {
//             return res
//             .status(200)
//             .json({ success: true, message: "Review not found"});
//         }
//         return res
//         .status(200)
//         .json({success: true, message: "Review deleted successfully"});
//     } catch (error) {
//         console.log(error , "error in deleteReview");
//         return res.status(500).json({success: false, message: "Internal server error"});
//     }
// };

// export const getAllReviews = async (req, res) => {
//     try {
//         const userId = req.body;
//         const user = await UserModel.findById(userId);
//         if (!user) {
//             return res
//             .status(404)
//             .json({ success: false, message: "User not found"});
//         }
//         const reviews = await ReviewModel.find({userId});

//         return res.status(200).json({ success: true, reviews,
//          });
//     } catch (error) {
//         console.log(error , "error in getAllReview");
//         return res.status(500).json({success: false, message: "Internal server error"});
//     }
// };


import mongoose from "mongoose";

export const deleteReview = async (req, res) => {
  try {
    const userId = req.userId;
    const reviewId = req.params.reviewId;

    // Check user authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    // Check valid Review ID
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Review ID",
      });
    }

    // Check user exists
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find and delete review
    const review = await ReviewModel.findByIdAndDelete(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully!",
    });

  } catch (error) {
    console.error("Delete Review Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

export const getAllReviews = async (req, res) => {
  try {
    const reviews = await ReviewModel.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "All reviews fetched successfully",
      reviews,
    });

  } catch (error) {
    console.log(error, "error in getAllReviews");

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};