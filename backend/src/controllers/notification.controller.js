const ID_PATTERN = /^[1-9]\d*$/;

export const createNotification = async (req, res) => {
  try {
    const { user_id, title, message, notification_type } = req.body;
    if (typeof user_id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user_id)) {
      return res.status(400).json({ success: false, message: "A valid user ID is required" });
    }
    if (typeof title !== "string" || !title.trim() || title.trim().length > 150) {
      return res.status(400).json({ success: false, message: "Title must be 1–150 characters" });
    }
    if (typeof message !== "string" || !message.trim()) return res.status(400).json({ success: false, message: "Message is required" });
    if (notification_type !== undefined && notification_type !== null &&
        (typeof notification_type !== "string" || notification_type.length > 50)) {
      return res.status(400).json({ success: false, message: "Notification type must be up to 50 characters" });
    }

    const { data, error } = await req.supabase.from("notifications").insert({
      user_id, title: title.trim(), message, notification_type,
    }).select().single();
    if (error?.code === "23503") return res.status(404).json({ success: false, message: "User not found" });
    if (error) throw error;
    return res.status(201).json({ success: true, data });
  } catch (error) {
    console.error("Create notification error:", error);
    return res.status(500).json({ success: false, message: "Unable to create notification" });
  }
};

export const getNotifications = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("notifications").select("*")
      .eq("user_id", req.user.id).order("created_at", { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Get notifications error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch notifications" });
  }
};

export const getNotificationById = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid notification ID" });
    const { data, error } = await req.supabase.from("notifications").select("*")
      .eq("id", req.params.id).eq("user_id", req.user.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Notification not found" });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Get notification error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch notification" });
  }
};

export const markNotificationAsRead = async (req, res) => {
  try {
    if (!ID_PATTERN.test(req.params.id)) return res.status(400).json({ success: false, message: "Invalid notification ID" });
    const { data, error } = await req.supabase.from("notifications").update({ is_read: true })
      .eq("id", req.params.id).eq("user_id", req.user.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: "Notification not found" });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Mark notification read error:", error);
    return res.status(500).json({ success: false, message: "Unable to update notification" });
  }
};

export const markAllNotificationsAsRead = async (req, res) => {
  try {
    const { data, error } = await req.supabase.from("notifications").update({ is_read: true })
      .eq("user_id", req.user.id).eq("is_read", false).select();
    if (error) throw error;
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Mark all notifications read error:", error);
    return res.status(500).json({ success: false, message: "Unable to update notifications" });
  }
};
