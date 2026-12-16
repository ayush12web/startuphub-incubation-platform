/**
 * Application status changes require one PostgreSQL RPC that updates both
 * applications.application_status and application_status_history atomically.
 * The supplied schema/RLS files do not define that RPC, so its name and
 * argument contract must not be guessed here.
 */
export const updateApplicationStatus = async () => {
  const error = new Error("Application status updates are not available until the agreed database RPC is installed");
  error.statusCode = 503;
  throw error;
};
