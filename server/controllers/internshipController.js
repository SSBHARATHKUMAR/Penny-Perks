const Internship = require("../models/Internship");

/*
Create Internship Application
POST /api/internships
*/

exports.createApplication = async (req, res) => {
  try {

    const {
      fullName,
      email,
      phone,
      college,
      degree,
      cgpa,
      skills,
      github,
      linkedin,
      portfolio,
      internshipRole
    } = req.body;

    const applicationId =
      "PPINT" + Date.now();

    const application =
      await Internship.create({

        applicationId,

        fullName,
        email,
        phone,
        college,
        degree,
        cgpa,

        skills: skills
          ? skills.split(",")
          : [],

        github,
        linkedin,
        portfolio,

        internshipRole,

        resumeUrl:
          req.file?.path || "",

        status: "Applied"
      });

    res.status(201).json({
      success: true,
      application
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Get All Applications
GET /api/internships
*/

exports.getApplications =
async (req, res) => {

  try {

    const applications =
      await Internship
        .find()
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Get Single Application
GET /api/internships/:id
*/

exports.getApplication =
async (req, res) => {

  try {

    const application =
      await Internship.findById(
        req.params.id
      );

    if (!application) {

      return res.status(404).json({
        success: false,
        message:
          "Application not found"
      });

    }

    res.status(200).json({
      success: true,
      application
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Update Status
PUT /api/internships/:id/status
*/

exports.updateStatus =
async (req, res) => {

  try {

    const application =
      await Internship.findById(
        req.params.id
      );

    if (!application) {

      return res.status(404).json({
        success: false,
        message:
          "Application not found"
      });

    }

    application.status =
      req.body.status;

    await application.save();

    res.status(200).json({
      success: true,
      application
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Delete Application
DELETE /api/internships/:id
*/

exports.deleteApplication =
async (req, res) => {

  try {

    const application =
      await Internship.findById(
        req.params.id
      );

    if (!application) {

      return res.status(404).json({
        success: false,
        message:
          "Application not found"
      });

    }

    await Internship.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Application deleted"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};