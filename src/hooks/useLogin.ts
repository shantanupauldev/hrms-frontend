import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { loginApi } from "@/services/authService";
import { useAuthStore } from "@/components/store/auth.store";

export const useLogin = <T extends object = Parameters<typeof loginApi>[0]>(
  login: (payload: T) => ReturnType<typeof loginApi> = loginApi as any
) => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
      Cookies.set("auth_token", data.access_token, {
        secure: true,
        sameSite: "lax",
        expires: 15,
      });

      setAuth(data.access_token, data.user);
    },
  });
};