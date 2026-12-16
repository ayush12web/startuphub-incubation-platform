const PAGE_SIZE = 1000;

// Supabase REST responses are paginated. Fetch every page so report totals do
// not silently stop at the API's default row limit.
const fetchAll = async (buildQuery) => {
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await buildQuery().range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
};

export const getDashboardSummary = async (req, res) => {
  try {
    const results = await Promise.all([
      req.supabase.from("startups").select("id", { count: "exact", head: true }),
      req.supabase.from("applications").select("id", { count: "exact", head: true }),
      req.supabase.from("mentors").select("user_id", { count: "exact", head: true }),
      req.supabase.from("students").select("user_id", { count: "exact", head: true }),
    ]);
    const failed = results.find((result) => result.error);
    if (failed) throw failed.error;
    return res.status(200).json({ success: true, summary: {
      startups: results[0].count ?? 0,
      applications: results[1].count ?? 0,
      mentors: results[2].count ?? 0,
      students: results[3].count ?? 0,
    } });
  } catch (error) {
    console.error("Dashboard summary error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch dashboard summary" });
  }
};

export const getApplicationReport = async (req, res) => {
  try {
    const rows = await fetchAll(() => req.supabase.from("applications").select("application_status").order("id", { ascending: true }));
    const report = { total: rows.length, pending: 0, under_review: 0, accepted: 0, rejected: 0 };
    rows.forEach(({ application_status }) => { if (Object.hasOwn(report, application_status)) report[application_status] += 1; });
    return res.status(200).json({ success: true, report });
  } catch (error) {
    console.error("Application report error:", error);
    return res.status(500).json({ success: false, message: "Failed to generate application report" });
  }
};

export const getStartupReport = async (req, res) => {
  try {
    const startups = await fetchAll(() => req.supabase.from("startups")
      .select("id, startup_name, industry, stage, created_at").order("id", { ascending: true }));
    return res.status(200).json({ success: true, count: startups.length, startups });
  } catch (error) {
    console.error("Startup report error:", error);
    return res.status(500).json({ success: false, message: "Failed to generate startup report" });
  }
};

export const getEvaluationReport = async (req, res) => {
  try {
    const rows = await fetchAll(() => req.supabase.from("evaluations")
      .select("overall_score, recommendation").order("id", { ascending: true }));
    const scored = rows.filter((item) => item.overall_score !== null);
    const average = scored.length ? scored.reduce((sum, item) => sum + Number(item.overall_score), 0) / scored.length : 0;
    const recommendations = { accept: 0, reject: 0, reconsider: 0 };
    rows.forEach(({ recommendation }) => { if (recommendation && Object.hasOwn(recommendations, recommendation)) recommendations[recommendation] += 1; });
    return res.status(200).json({ success: true, report: {
      total: rows.length,
      scored_evaluations: scored.length,
      average_score: Number(average.toFixed(2)),
      recommendations,
    } });
  } catch (error) {
    console.error("Evaluation report error:", error);
    return res.status(500).json({ success: false, message: "Failed to generate evaluation report" });
  }
};
