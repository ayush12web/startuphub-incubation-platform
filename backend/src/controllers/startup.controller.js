const ID_PATTERN = /^[1-9]\d*$/;
const OPTIONAL_FIELDS = {
  description: Infinity,
  industry: 100,
  stage: 50,
  website: 255,
  logo_url: Infinity,
};

const validateStartupFields = (body, fields) => {
  for (const [field, maxLength] of Object.entries(fields)) {
    const value = body[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== "string") return `${field} must be a string or null`;
    if (value.length > maxLength) return `${field} exceeds its maximum length`;
    if (typeof value === "string" && field !== "description" && field !== "logo_url") body[field] = value.trim();
    if (field === "website" && value.trim()) {
      try { new URL(value.trim()); } catch { return "Website must be a valid URL"; }
      if (!/^https?:\/\//i.test(value.trim())) return "Website must start with http:// or https://";
    }
  }
  return null;
};

export const createStartup = async (req, res) => {
  try {
    const { startup_name, description, industry, stage, website, logo_url } = req.body;
    if (typeof startup_name !== "string" || !startup_name.trim() || startup_name.trim().length > 150) {
      return res.status(400).json({ success: false, message: "Startup name must be 1–150 characters" });
    }
    const validationError = validateStartupFields(req.body, OPTIONAL_FIELDS);
    if (validationError) return res.status(400).json({ success: false, message: validationError });

    const { data, error } = await req.supabase.from("startups").insert({
      startup_name: startup_name.trim(), description, industry, stage, website, logo_url, created_by: req.user.id,
    }).select().single();
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Startup created successfully", data });
  } catch (error) {
    console.error("Create startup error:", error);
    return res.status(500).json({ success: false, message: "Unable to create startup" });
  }
};

export const getStartups = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("startups").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get startups error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch startups" });
  }
};

export const getStartupById = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid startup ID" });
    const { data, error } = await req.supabase.from("startups").select("*").eq("id", req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Startup not found" });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Get startup error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch startup" });
  }
};

export const updateStartup = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid startup ID" });
    const fields = { startup_name: 150, ...OPTIONAL_FIELDS };
    const updates = {};
    for (const field of Object.keys(fields)) if (req.body[field] !== undefined) updates[field] = req.body[field];
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: "No valid fields provided" });
    if (updates.startup_name !== undefined) {
      if (typeof updates.startup_name !== "string" || !updates.startup_name.trim() || updates.startup_name.trim().length > 150) {
        return res.status(400).json({ success: false, message: "Startup name must be 1–150 characters" });
      }
      updates.startup_name = updates.startup_name.trim();
    }
    const validationError = validateStartupFields(updates, OPTIONAL_FIELDS);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    updates.updated_at = new Date().toISOString();
    const { data, error } = await req.supabase.from("startups").update(updates)
      .eq("id", req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Startup not found" });
    return res.status(200).json({ success: true, message: "Startup updated successfully", data });
  } catch (error) {
    console.error("Update startup error:", error);
    return res.status(500).json({ success: false, message: "Unable to update startup" });
  }
};

export const deleteStartup = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid startup ID" });
    const { data, error } = await req.supabase.from("startups").delete().eq("id", req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Startup not found" });
    return res.status(200).json({ success: true, message: "Startup deleted successfully", data });
  } catch (error) {
    console.error("Delete startup error:", error);
    return res.status(500).json({ success: false, message: "Unable to delete startup" });
  }
};

export const getStartupMembers = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid startup ID" });
    const { data, error } = await req.supabase.from("startup_members").select("*").eq("startup_id", req.params.id);
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get startup members error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch startup members" });
  }
};

export const addStartupMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, member_role } = req.body;
    if (!ID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid startup ID" });
    if (typeof user_id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user_id)) {
      return res.status(400).json({ success: false, message: "A valid user ID is required" });
    }
    if (member_role !== undefined && (typeof member_role !== "string" || !member_role.trim() || member_role.trim().length > 50)) {
      return res.status(400).json({ success: false, message: "Member role must be 1–50 characters" });
    }
    const { data, error } = await req.supabase.from("startup_members").insert({
      startup_id: id, user_id, member_role: member_role?.trim() || "member",
    }).select().single();
    if (error?.code === "23505") return res.status(409).json({ success: false, message: "User is already a member of this startup" });
    if (error?.code === "23503") return res.status(400).json({ success: false, message: "Startup or user does not exist" });
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Startup member added successfully", data });
  } catch (error) {
    console.error("Add startup member error:", error);
    return res.status(500).json({ success: false, message: "Unable to add startup member" });
  }
};
