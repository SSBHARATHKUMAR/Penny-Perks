const PricingRequest =
require("../models/PricingRequest");

const Client =
require("../models/Client");

const bcrypt =
require("bcryptjs");

/*
Create Pricing Request
*/

exports.createRequest =
async (req, res) => {

  try {

    const {
      name,
      email,
      phone,
      company,
      projectType,
      budget,
      description
    } = req.body;

    const requestId =
      "PPRQ" + Date.now();

    const request =
      await PricingRequest.create({

        requestId,

        name,
        email,
        phone,
        company,

        projectType,
        budget,
        description,

        status: "Pending"
      });

    res.status(201).json({
      success: true,
      request
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Get All Requests
*/

exports.getRequests =
async (req, res) => {

  try {

    const requests =
      await PricingRequest.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Approve Request
*/

exports.approveRequest =
async (req, res) => {

  try {

    const request =
      await PricingRequest.findById(
        req.params.id
      );

    if (!request) {

      return res.status(404).json({
        success: false,
        message:
          "Request not found"
      });

    }

    request.status =
      "Approved";

    await request.save();

    const clientId =
      "PP" +
      Math.floor(
        100000 + Math.random() * 900000
      );

    const rawPassword =
      Math.random()
        .toString(36)
        .slice(-8);

    const hashedPassword =
      await bcrypt.hash(
        rawPassword,
        10
      );

    const client =
      await Client.create({

        clientId,

        name: request.name,

        email: request.email,

        company: request.company,

        password:
          hashedPassword
      });

    res.status(200).json({

      success: true,

      request,

      client,

      generatedPassword:
        rawPassword

    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

/*
Reject Request
*/

exports.rejectRequest =
async (req, res) => {

  try {

    const request =
      await PricingRequest.findById(
        req.params.id
      );

    if (!request) {

      return res.status(404).json({
        success: false,
        message:
          "Request not found"
      });

    }

    request.status =
      "Rejected";

    await request.save();

    res.status(200).json({
      success: true,
      request
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};