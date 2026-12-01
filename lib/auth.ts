import axios from "axios";
import { z } from "zod";

export const loginCredentialsSchema = z.object({
  email: z.string().email().max(100),
  password: z.string().min(8),
});

export const loginResponseSchema = z.object({
  authenticated: z.literal(true),
});

export const backendLoginResponseSchema = z.object({
  token: z.string().min(1),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const validCredentials = loginCredentialsSchema.parse(credentials);
  try {
    const response = await axios.post<unknown>("/api/auth/login", validCredentials);
    const parsedResponse = loginResponseSchema.safeParse(response.data);

    if (!parsedResponse.success) {
      throw new Error("The server returned an invalid login response.");
    }

    return parsedResponse.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      const message = error.response?.data?.message;
      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to sign in. Please try again.",
      );
    }

    throw error;
  }
}

export async function logout(): Promise<void> {
  await axios.post("/api/auth/logout");
}
