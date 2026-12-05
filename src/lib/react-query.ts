import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import Cookies from "js-cookie";

// Messages thrown by server action guards when the token is absent,
// plus the sentinel thrown by serverApi's 401 interceptor.
const AUTH_ERROR_MESSAGES = new Set([
  "AUTH_ERROR",
  "Authentication required",
  "Authentication token missing",
]);

const handleAuthError = (error: unknown) => {
  if (!(error instanceof Error)) return;
  if (!AUTH_ERROR_MESSAGES.has(error.message)) return;

  Cookies.remove("auth_token");

  // Defer so the QueryClient finishes its current flush before we hard-navigate
  setTimeout(() => {
    window.location.replace("/auth/login");
  }, 0);
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleAuthError }),
  mutationCache: new MutationCache({ onError: handleAuthError }),
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
