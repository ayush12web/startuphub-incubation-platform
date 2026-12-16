
export const getUsers = async (req, res) => {
  try {
    const { data: users, error } = await req.supabase
      .from("users")
      .select(`
        id,
        full_name,
        phone,
        created_at,
        user_roles (
          roles (
            role_name
          )
        )
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedUsers = users.map((user) => ({
      id: user.id,
      full_name: user.full_name,
      phone: user.phone,
      created_at: user.created_at,
      roles: (user.user_roles || [])
        .map((item) => item.roles?.role_name)
        .filter(Boolean),
    }));

    return res.status(200).json({
      success: true,
      count: formattedUsers.length,
      data: formattedUsers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
};
