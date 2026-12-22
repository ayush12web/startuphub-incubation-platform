const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const hasRole = async (supabase, role) => {
  const { data, error } = await supabase.rpc("has_role", { _role: role });
  if (error) throw error;
  return Boolean(data);
};

const validPagination = (query) => {
  const pageValue = Number(query.page ?? 1);
  const limitValue = Number(query.limit ?? 10);
  return {
    page: Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1,
    limit: Number.isInteger(limitValue) && limitValue > 0 ? Math.min(limitValue, 100) : 10,
  };
};

export const getMentorById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!UUID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid mentor ID" });

    const isAdmin = await hasRole(req.supabase, "admin");
    const isMentor = await hasRole(req.supabase, "mentor");
    if (!isAdmin && (!isMentor || req.user.id !== id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { data: mentor, error } = await req.supabase
      .from("mentors")
      .select("user_id, designation, organization, expertise, experience_years, bio, linkedin_url, created_at, updated_at")
      .eq("user_id", id)
      .maybeSingle();
    if (error) throw error;
    if (!mentor) return res.status(404).json({ success: false, message: "Mentor profile not found" });

    const { data: user, error: userError } = await req.supabase
      .from("users").select("full_name").eq("id", id).maybeSingle();
    if (userError) throw userError;

    return res.status(200).json({ success: true, data: { ...mentor, full_name: user?.full_name ?? null } });
  } catch (error) {
    console.error("Get mentor error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch mentor profile" });
  }
};

export const getMentors = async (req, res) => {
  try {
    const { page, limit } = validPagination(req.query);
    const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";

    let query = req.supabase
      .from("mentors")
      .select("user_id, designation, organization, expertise, experience_years", { count: "exact" })
      .order("user_id", { ascending: true });

    if (search) {
      const { data: nameMatches, error: nameError } = await req.supabase
        .from("users").select("id").ilike("full_name", `%${search}%`);
      if (nameError) throw nameError;
      const { data: expertiseMatches, error: expertiseError } = await req.supabase
        .from("mentors").select("user_id").ilike("expertise", `%${search}%`);
      if (expertiseError) throw expertiseError;
      const ids = [...new Set([
        ...nameMatches.map((item) => item.id),
        ...expertiseMatches.map((item) => item.user_id),
      ])];
      if (!ids.length) {
        return res.status(200).json({ success: true, data: [], pagination: { page, limit, total: 0, totalPages: 0 } });
      }
      query = query.in("user_id", ids);
    }

    const { data: mentors, count, error } = await query.range((page - 1) * limit, page * limit - 1);
    if (error) throw error;
    const ids = mentors.map((mentor) => mentor.user_id);
    let users = [];
    if (ids.length) {
      const result = await req.supabase.from("users").select("id, full_name").in("id", ids);
      if (result.error) throw result.error;
      users = result.data;
    }
    const names = new Map(users.map((user) => [user.id, user.full_name]));

    return res.status(200).json({
      success: true,
      data: mentors.map((mentor) => ({ ...mentor, full_name: names.get(mentor.user_id) ?? null })),
      pagination: { page, limit, total: count ?? 0, totalPages: Math.ceil((count ?? 0) / limit) },
    });
  } catch (error) {
    console.error("Get mentors error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch mentors" });
  }
};

export const updateMentorProfile = async (req, res) => {
  try {
    const { id } = req.params;
    if (!UUID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid mentor ID" });

    const [isAdmin, isMentor] = await Promise.all([
      hasRole(req.supabase, "admin"),
      hasRole(req.supabase, "mentor"),
    ]);
    if (!isAdmin && (!isMentor || req.user.id !== id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const allowed = ["designation", "organization", "expertise", "experience_years", "bio", "linkedin_url"];
    const updates = {};
    for (const field of allowed) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: "No valid fields provided" });

    for (const field of ["designation", "organization", "expertise", "bio", "linkedin_url"]) {
      if (updates[field] !== undefined && updates[field] !== null && typeof updates[field] !== "string") {
        return res.status(400).json({ success: false, message: `${field} must be a string or null` });
      }
      if (typeof updates[field] === "string") updates[field] = updates[field].trim() || null;
    }
    if (updates.experience_years !== undefined && updates.experience_years !== null &&
        (!Number.isInteger(updates.experience_years) || updates.experience_years < 0 || updates.experience_years > 32767)) {
      return res.status(400).json({ success: false, message: "Experience years must be a non-negative whole number" });
    }
    if (updates.linkedin_url && !/^https?:\/\//i.test(updates.linkedin_url)) {
      return res.status(400).json({ success: false, message: "LinkedIn URL must start with http:// or https://" });
    }

    updates.updated_at = new Date().toISOString();
    const { data, error } = await req.supabase.from("mentors").update(updates)
      .eq("user_id", id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Mentor profile not found" });

    return res.status(200).json({ success: true, message: "Mentor profile updated successfully", data });
  } catch (error) {
    console.error("Update mentor error:", error);
    return res.status(500).json({ success: false, message: "Unable to update mentor profile" });
  }
};

export const getMentorDashboard = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("mentor_assignments")
      .select("id, startup_id, assignment_status, assigned_at")
      .eq("mentor_id", req.user.id).order("assigned_at", { ascending: false });
    if (error) throw error;

    const counts = { active: 0, completed: 0, cancelled: 0 };
    data.forEach(({ assignment_status }) => { if (counts[assignment_status] !== undefined) counts[assignment_status] += 1; });
    return res.status(200).json({ success: true, data: {
      totalAssignments: data.length,
      activeAssignments: counts.active,
      completedAssignments: counts.completed,
      cancelledAssignments: counts.cancelled,
      recentAssignments: data.slice(0, 5),
    } });
  } catch (error) {
    console.error("Mentor dashboard error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch mentor dashboard" });
  }
};

export const getMentorStartups = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("mentor_assignments")
      .select("startup_id, assignment_status, assigned_at, startups(id, startup_name, description, industry, stage, website, logo_url)")
      .eq("mentor_id", req.user.id).eq("assignment_status", "active")
      .order("assigned_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, data: data
      .filter((item) => item.startups)
      .map((item) => ({ ...item.startups, assignment_status: item.assignment_status, assigned_at: item.assigned_at })) });
  } catch (error) {
    console.error("Mentor startups error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch assigned startups" });
  }
};
