import { AuthProvider } from "react-admin";
import { API } from "@/lib/api";

export const authProvider: AuthProvider = {
  login: async ({ password }) => {
    const r = await fetch(API + "/admin/verif", { headers: { "x-admin-token": password } });
    if (!r.ok) throw new Error("Access denied");
    sessionStorage.secret = password;
  },
  logout: async () => { 
    sessionStorage.removeItem("secret"); 
  },
  checkAuth: async () => {
    if (!sessionStorage.secret) throw new Error();
    const r = await fetch(API + "/admin/verif", { headers: { "x-admin-token": sessionStorage.secret } });
    if (!r.ok) { 
      sessionStorage.removeItem("secret"); 
      throw new Error(); 
    }
  },
  checkError: async (e) => { 
    if (e.status === 401 || e.status === 403) {
      sessionStorage.removeItem("secret");
      throw e;
    }
  },
  getPermissions: () => Promise.resolve(),
};
