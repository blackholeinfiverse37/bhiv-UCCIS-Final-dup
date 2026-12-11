
/**
 * UCCIS Backend Health Controller
 *
 * Provides a lightweight health endpoint for Docker.
 * This endpoint checks whether the backend server is running.
 * It does not query MongoDB, so database delays do not
 * cause Docker to mark the backend as unhealthy.
 */

exports.health = (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      status: "Healthy",
      service: "UCCIS Backend",
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Health Check Error:", error.message);

    return res.status(500).json({
      success: false,
      status: "Unhealthy",
      service: "UCCIS Backend",
      message: "Health check failed",
      timestamp: new Date().toISOString()
    });
  }
};
