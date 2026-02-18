
const AUTH_KEY = "tes_admin_auth";
const USERS_KEY = "tes_admin_users";

export const signup = (email: string, pass: string) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.find((u: any) => u.email === email)) return { success: false, message: "User exists" };
    users.push({ email, pass });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true };
};

export const login = (email: string, pass: string) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const user = users.find((u: any) => u.email === email && u.pass === pass);
    if (user) {
        localStorage.setItem(AUTH_KEY, JSON.stringify({ email, isLoggedIn: true }));
        return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
};

export const logout = () => {
    localStorage.removeItem(AUTH_KEY);
};

export const isAuthenticated = () => {
    if (typeof window === "undefined") return false;
    const auth = localStorage.getItem(AUTH_KEY);
    return auth ? JSON.parse(auth).isLoggedIn : false;
};
