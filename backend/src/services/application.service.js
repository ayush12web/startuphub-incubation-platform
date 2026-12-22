export const updateApplicationStatus = async (
  supabase,
  applicationId,
  newStatus,
  remarks = null
) => {
  const { error } = await supabase.rpc("update_application_status", {
    p_application_id: applicationId,
    p_new_status: newStatus,
    p_remarks: remarks ?? null,
  });

  if (error) {
    const serviceError = new Error(
      error.message || "Unable to update application status"
    );

    serviceError.statusCode =
      error.code === "42501" ? 403 :
      error.code === "P0001" ? 400 :
      500;

    throw serviceError;
  }

  return {
    application_id: applicationId,
    application_status: newStatus,
    remarks: remarks ?? null,
  };
};
