
export const getStudentProfile = async (req, res) => {
  try {
    const { data: student, error } = await req.supabase
      .from("students")
      .select("*")
      .eq("user_id", req.user.id)
      .maybeSingle();

    if (error) throw error;

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    const { data: user, error: userError } = await req.supabase
      .from("users")
      .select("id, full_name, phone")
      .eq("id", req.user.id)
      .maybeSingle();

    if (userError) throw userError;

    return res.status(200).json({
      success: true,
      data: {
        ...student,
        user,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve student profile",
    });
  }
};

export const updateStudentProfile = async (req, res) => {
  try {
    const {
      institution_name,
      course,
      department,
      graduation_year,
    } = req.body;

    const updates = {};

    const fields = {
      institution_name,
      course,
      department,
    };

    for (const [field, value] of Object.entries(fields)) {
      if (value !== undefined) {
        if (typeof value !== "string" || !value.trim()) {
          return res.status(400).json({
            success: false,
            message: `${field} must be a non-empty string`,
          });
        }

        updates[field] = value.trim();
      }
    }

    if (graduation_year !== undefined) {
      if (
        !Number.isInteger(graduation_year) ||
        graduation_year < 2000 ||
        graduation_year > 2100
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid graduation year",
        });
      }

      updates.graduation_year = graduation_year;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid profile fields provided",
      });
    }

    updates.updated_at = new Date().toISOString();

    const { data, error } = await req.supabase
      .from("students")
      .update(updates)
      .eq("user_id", req.user.id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student profile updated successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to update student profile",
    });
  }
};

export const getStudentDashboard = async (req, res) => {
  try {
    const { data: applications, error } = await req.supabase
      .from("applications")
      .select("id, startup_id, application_status, applied_at")
      .eq("student_id", req.user.id)
      .order("applied_at", { ascending: false });

    if (error) throw error;

    const statusCounts = {};

    applications.forEach((application) => {
      const status = application.application_status || "Unknown";
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    return res.status(200).json({
      success: true,
      data: {
        totalApplications: applications.length,
        statusCounts,
        recentApplications: applications.slice(0, 5),
      },
    });
  } catch (error) {
    console.error("Student dashboard error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve student dashboard",
    });
  }
};
