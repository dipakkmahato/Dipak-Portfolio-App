import ProjectModel from "../models/project.model.js";
import UserModel from "../models/user.model.js";
import uploadOnCloudinary from "../utils/uploadOnCloudinary.js";

export const addProject = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, description, github, live } = req.body;
    if (!title || !description) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    const user = await UserModel.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    let projectImage;

    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Please upload a file" });
    }

    try {
      projectImage = await uploadOnCloudinary(
        req.file.buffer,
        "project-images",
      );
    } catch (error) {
      console.log(error, "Error uploading image to Cloudinary");
      return res
        .status(500)
        .json({ success: false, message: "Error uploading image" });
    }

    const project = await ProjectModel.create({
      userId,
      title,
      description,
      projectImage,
      github,
      live,
    });
    return res.status(200).json({
      success: true,
      message: "Project added successfully"
    });
  } catch (error) {
    console.error(error, "Error in addProject controller");
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const userId = req.userId;
    const projectId = req.params.projectId;
    const user = await UserModel.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const project = await ProjectModel.findByIdAndDelete({
      _id: projectId,
    });
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });

  } catch (error) {
    console.error(error, "Error in deleteProject controller");
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const GetAdminProject = async (req, res) => {
  try {
    const userId = req.params.userId;
    const user = await UserModel.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const projects = await ProjectModel.find({ userId });
    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      projects,
    });
  } catch (error) {
    console.error(error, "Error in GetAdminProject controller");
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
