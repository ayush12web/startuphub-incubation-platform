const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ID_PATTERN = /^[1-9]\d*$/;
const STATUSES = ["active", "completed", "cancelled"];

const hasRole = async (supabase, role) => {
  const { data, error } = await supabase.rpc("has_role", { _role: role });
  if (error) throw error;
  return Boolean(data);
};

export const assignMentor = async (req, res) => {
  try {
    const { mentor_id, startup_id } = req.body;
    if (typeof mentor_id !== "string" || !UUID_PATTERN.test(mentor_id) ||
        !ID_PATTERN.test(String(startup_id ?? ""))) {
      return res.status(400).json({ success: false, message: "Valid mentor ID and startup ID are required" });
    }

    const { data, error } = await req.supabase.from("mentor_assignments").insert({
      mentor_id, startup_id, assigned_by: req.user.id, assignment_status: "active",
    }).select().single();

    if (error?.code === "23505") return res.status(409).json({ success: false, message: "An assignment already exists for this mentor and startup" });
    if (error?.code === "23503") return res.status(400).json({ success: false, message: "Mentor or startup does not exist" });
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Mentor assigned successfully", data });
  } catch (error) {
    console.error("Assign mentor error:", error);
    return res.status(500).json({ success: false, message: "Failed to assign mentor" });
  }
};

export const getAssignments = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("mentor_assignments").select("*")
      .order("assigned_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get assignments error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch assignments" });
  }
};

export const getAssignmentById = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid assignment ID" });
    const { data, error } = await req.supabase.from("mentor_assignments").select("*")
      .eq("id", req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Assignment not found" });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Get assignment error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch assignment" });
  }
};

export const getMentorAssignments = async (req, res) => {
  try {
    const { mentorId } = req.params;
    if (!UUID_PATTERN.test(mentorId)) return res.status(400).json({ success: false, message: "Invalid mentor ID" });
    const [isAdmin, isMentor] = await Promise.all([
      hasRole(req.supabase, "admin"), hasRole(req.supabase, "mentor"),
    ]);
    if (!isAdmin && (!isMentor || req.user.id !== mentorId)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { data, error } = await req.supabase.from("mentor_assignments").select("*")
      .eq("mentor_id", mentorId).order("assigned_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get mentor assignments error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch mentor assignments" });
  }
};

export const updateAssignmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { assignment_status } = req.body;
    if (!ID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid assignment ID" });
    if (!STATUSES.includes(assignment_status)) return res.status(400).json({ success: false, message: "Invalid assignment status" });

    const { data, error } = await req.supabase.from("mentor_assignments")
      .update({ assignment_status, updated_at: new Date().toISOString() })
      .eq("id", id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Assignment not found" });
    return res.status(200).json({ success: true, message: "Assignment status updated successfully", data });
  } catch (error) {
    console.error("Update assignment status error:", error);
    return res.status(500).json({ success: false, message: "Failed to update assignment status" });
  }
};
