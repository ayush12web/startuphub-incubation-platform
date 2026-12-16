
export const notFound = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (err instanceof Error && err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File size must not exceed 5 MB"
        : err.code === "LIMIT_FILE_COUNT"
          ? "Only one file can be uploaded at a time"
          : "File upload failed";

    return res.status(400).json({
      success: false,
      message,
    });
  }

  if (
    err.message ===
    "Only PDF, DOC, DOCX, JPG and PNG files are allowed"
  ) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  const statusCode = err.statusCode || err.status || 500;

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? "Internal server error"
        : err.message || "Request failed",
  });
};
