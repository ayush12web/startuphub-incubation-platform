const ID_PATTERN = /^[1-9]\d*$/;
const RECOMMENDATIONS = ["accept", "reject", "reconsider"];
const isScore = (value, max = 100) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= max;

export const createEvaluation = async (req, res) => {
  try {
    const { application_id, overall_score, feedback, recommendation } = req.body;
    if (!ID_PATTERN.test(String(application_id ?? ""))) return res.status(400).json({ success: false, message: "Valid application ID is required" });
    if (overall_score !== undefined && overall_score !== null && !isScore(overall_score)) return res.status(400).json({ success: false, message: "Overall score must be between 0 and 100" });
    if (feedback !== undefined && feedback !== null && typeof feedback !== "string") return res.status(400).json({ success: false, message: "Feedback must be a string or null" });
    if (recommendation !== undefined && recommendation !== null && !RECOMMENDATIONS.includes(recommendation)) return res.status(400).json({ success: false, message: "Invalid recommendation" });

    // RLS exposes only applications belonging to startups actively assigned to this mentor.
    const { data: application, error: applicationError } = await req.supabase.from("applications")
      .select("id, startup_id").eq("id", application_id).maybeSingle();
    if (applicationError) throw applicationError;
    if (!application) return res.status(404).json({ success: false, message: "Application not found or not assigned to you" });

    const { data: assignment, error: assignmentError } = await req.supabase.from("mentor_assignments")
      .select("id").eq("mentor_id", req.user.id).eq("startup_id", application.startup_id)
      .eq("assignment_status", "active").maybeSingle();
    if (assignmentError) throw assignmentError;
    if (!assignment) return res.status(403).json({ success: false, message: "You are not actively assigned to this startup" });

    const { data, error } = await req.supabase.from("evaluations").insert({
      application_id, evaluated_by: req.user.id, overall_score, feedback, recommendation,
    }).select().single();
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Evaluation created successfully", data });
  } catch (error) {
    console.error("Create evaluation error:", error);
    return res.status(500).json({ success: false, message: "Failed to create evaluation" });
  }
};

export const getEvaluations = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("evaluations").select("*").order("evaluated_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get evaluations error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch evaluations" });
  }
};

export const getEvaluationById = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid evaluation ID" });
    const { data, error } = await req.supabase.from("evaluations").select("*").eq("id", req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Evaluation not found" });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Get evaluation error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch evaluation" });
  }
};

export const getApplicationEvaluations = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.applicationId)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const { data, error } = await req.supabase.from("evaluations").select("*")
      .eq("application_id", req.params.applicationId).order("evaluated_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get application evaluations error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch application evaluations" });
  }
};

export const updateEvaluation = async (req, res) => {
  try {
    const { id } = req.params;
    const { overall_score, feedback, recommendation } = req.body;
    if (!ID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid evaluation ID" });
    const updates = {};
    if (overall_score !== undefined) {
      if (overall_score !== null && !isScore(overall_score)) return res.status(400).json({ success: false, message: "Overall score must be between 0 and 100" });
      updates.overall_score = overall_score;
    }
    if (feedback !== undefined) {
      if (feedback !== null && typeof feedback !== "string") return res.status(400).json({ success: false, message: "Feedback must be a string or null" });
      updates.feedback = feedback;
    }
    if (recommendation !== undefined) {
      if (recommendation !== null && !RECOMMENDATIONS.includes(recommendation)) return res.status(400).json({ success: false, message: "Invalid recommendation" });
      updates.recommendation = recommendation;
    }
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: "No evaluation fields provided" });
    const { data, error } = await req.supabase.from("evaluations").update(updates).eq("id", id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Evaluation not found" });
    return res.status(200).json({ success: true, message: "Evaluation updated successfully", data });
  } catch (error) {
    console.error("Update evaluation error:", error);
    return res.status(500).json({ success: false, message: "Failed to update evaluation" });
  }
};

export const getEvaluationCriteria = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("evaluation_criteria").select("*").order("id", { ascending: true });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get criteria error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch evaluation criteria" });
  }
};

export const createEvaluationCriterion = async (req, res) => {
  try {
    const { criterion_name, description, max_score = 10 } = req.body;
    if (typeof criterion_name !== "string" || !criterion_name.trim() || criterion_name.trim().length > 150) return res.status(400).json({ success: false, message: "Criterion name must be 1–150 characters" });
    if (description !== undefined && description !== null && typeof description !== "string") return res.status(400).json({ success: false, message: "Description must be a string or null" });
    if (typeof max_score !== "number" || !Number.isFinite(max_score) || max_score <= 0 || max_score > 999.99) return res.status(400).json({ success: false, message: "Maximum score must be greater than 0 and fit the database numeric range" });
    const { data, error } = await req.supabase.from("evaluation_criteria").insert({ criterion_name: criterion_name.trim(), description, max_score }).select().single();
    if (error?.code === "23505") return res.status(409).json({ success: false, message: "An evaluation criterion with this name already exists" });
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Evaluation criterion created successfully", data });
  } catch (error) {
    console.error("Create criterion error:", error);
    return res.status(500).json({ success: false, message: "Failed to create evaluation criterion" });
  }
};

export const updateEvaluationCriterion = async (req, res) => {
  try {
    const { id } = req.params;
    const { criterion_name, description, max_score } = req.body;
    if (!ID_PATTERN.test(id)) return res.status(400).json({ success: false, message: "Invalid criterion ID" });
    const updates = {};
    if (criterion_name !== undefined) {
      if (typeof criterion_name !== "string" || !criterion_name.trim() || criterion_name.trim().length > 150) return res.status(400).json({ success: false, message: "Criterion name must be 1–150 characters" });
      updates.criterion_name = criterion_name.trim();
    }
    if (description !== undefined) {
      if (description !== null && typeof description !== "string") return res.status(400).json({ success: false, message: "Description must be a string or null" });
      updates.description = description;
    }
    if (max_score !== undefined) {
      if (typeof max_score !== "number" || !Number.isFinite(max_score) || max_score <= 0 || max_score > 999.99) return res.status(400).json({ success: false, message: "Maximum score must be greater than 0 and fit the database numeric range" });
      updates.max_score = max_score;
    }
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: "No criterion fields provided" });
    const { data, error } = await req.supabase.from("evaluation_criteria").update(updates).eq("id", id).select().maybeSingle();
    if (error?.code === "23505") return res.status(409).json({ success: false, message: "Criterion name already exists" });
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Evaluation criterion not found" });
    return res.status(200).json({ success: true, message: "Evaluation criterion updated successfully", data });
  } catch (error) {
    console.error("Update criterion error:", error);
    return res.status(500).json({ success: false, message: "Failed to update evaluation criterion" });
  }
};

export const getEvaluationScores = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid evaluation ID" });
    const { data, error } = await req.supabase.from("evaluation_scores").select("*")
      .eq("evaluation_id", req.params.id).order("id", { ascending: true });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get evaluation scores error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch evaluation scores" });
  }
};

export const addEvaluationScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { criterion_id, score, comments } = req.body;
    if (!ID_PATTERN.test(id) || !ID_PATTERN.test(String(criterion_id ?? ""))) return res.status(400).json({ success: false, message: "Valid evaluation and criterion IDs are required" });
    if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 999.99) return res.status(400).json({ success: false, message: "Score must be a non-negative number" });
    if (comments !== undefined && comments !== null && typeof comments !== "string") return res.status(400).json({ success: false, message: "Comments must be a string or null" });
    const { data, error } = await req.supabase.from("evaluation_scores").insert({ evaluation_id: id, criterion_id, score, comments }).select().single();
    if (error?.code === "23505") return res.status(409).json({ success: false, message: "A score already exists for this evaluation criterion" });
    if (error?.code === "23503") return res.status(400).json({ success: false, message: "Evaluation or criterion not found" });
    if (error?.code === "P0001") return res.status(400).json({ success: false, message: error.message });
    if (error) throw error;
    return res.status(201).json({ success: true, message: "Evaluation score added successfully", data });
  } catch (error) {
    console.error("Add evaluation score error:", error);
    return res.status(500).json({ success: false, message: "Failed to add evaluation score" });
  }
};
