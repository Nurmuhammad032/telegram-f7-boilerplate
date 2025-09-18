import { QueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (errorCount, error) => {
        const err = error as AxiosError;
        if (err.response?.status === 401 || err.response?.status === 404) {
          return false;
        }
        return errorCount < 2; // Retry 2 times
      },
    },
  },
});
