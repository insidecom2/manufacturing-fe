import axios from "axios";
import { NextResponse } from "next/server";

import {
  backendLoginResponseSchema,
  loginCredentialsSchema,
  loginResponseSchema,
} from "@/lib/auth";
import { API_ENDPOINT, API_PREFIX } from "../../const";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const credentials = loginCredentialsSchema.safeParse(body);

  if (!credentials.success) {
    return NextResponse.json(
      {
        message: "Enter a valid email and a password of at least 8 characters.",
      },
      { status: 400 },
    );
  }

  let apiBody: unknown;
  try {
    const response = await axios.post<unknown>(
      `${API_ENDPOINT}${API_PREFIX}/auth/login`,
      credentials.data,
      { timeout: 10_000 },
    );
    apiBody = response.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      if (!error.response) {
        return NextResponse.json(
          { message: "Unable to reach the authentication service." },
          { status: 503 },
        );
      }

      const message = error.response.data?.message;
      return NextResponse.json(
        {
          message:
            typeof message === "string"
              ? message
              : "Unable to sign in. Please try again.",
        },
        { status: error.response.status },
      );
    }

    return NextResponse.json(
      { message: "Unable to reach the authentication service." },
      { status: 503 },
    );
  }

  const backendLoginResponse = backendLoginResponseSchema.safeParse(apiBody);
  if (!backendLoginResponse.success) {
    return NextResponse.json(
      { message: "The authentication service returned an invalid response." },
      { status: 502 },
    );
  }

  const response = NextResponse.json(
    loginResponseSchema.parse({ authenticated: true }),
  );
  response.cookies.set("auth_token", backendLoginResponse.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 15 * 60,
  });

  return response;
}
