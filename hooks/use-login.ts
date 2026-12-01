import { useMutation } from "@tanstack/react-query";

import { login, type LoginCredentials } from "@/lib/auth";

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
  });
}
