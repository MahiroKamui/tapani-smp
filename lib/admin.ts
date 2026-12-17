type AdminUser = {
    id: string
    email?: string | null
}

/**
 * Accounts allowed to use the dashboard console.
 * Configure with DASHBOARD_ADMINS in .env: comma separated emails or user ids.
 * Example: DASHBOARD_ADMINS=ronya@example.com,Boowe@example.com
 */
export function isDashboardAdmin(user: AdminUser) {
    const allowed = (process.env.DASHBOARD_ADMINS ?? "")
        .split(",")
        .map((entry) => entry.trim().toLowerCase())
        .filter(Boolean)

    if (allowed.length === 0) return false

    return (
        allowed.includes(user.id.toLowerCase()) ||
        (!!user.email && allowed.includes(user.email.toLowerCase()))
    )
}
