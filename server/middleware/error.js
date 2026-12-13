const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  if (err.name === "MulterError") {
    statusCode = 400;
    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File is too large (max 5 MB)"
        : `Upload error: ${err.message}`;
  }
  if (err.message === "Unsupported file type") {
    statusCode = 400;
    message = "Unsupported file type. Upload a PDF, image, or ZIP file.";
  }
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors || {})
      .map((e) => e.message)
      .join(", ") || message;
  }
  if (err.code === 11000) {
    statusCode = 409;
    message = "A record with that value already exists";
  }

  const body = { success: false, message };
  if (process.env.NODE_ENV !== "production" && statusCode >= 500) {
    body.stack = err.stack;
  }
  return res.status(statusCode).json(body);
};

module.exports = { notFound, errorHandler };
