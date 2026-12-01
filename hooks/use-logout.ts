import { useMutation } from "@tanstack/react-query";

import { logout } from "@/lib/auth";

export function useLogout() {
  return useMutation({ mutationFn: logout });
}
