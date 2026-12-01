import axios, { HttpStatusCode } from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CreateOrderRequestSchema } from "@/lib/orders";

import { API_ENDPOINT, API_PREFIX } from "../const";

export async function GET() {
  const token = (await cookies()).get("auth_token")?.value;
  if (!token) {
    return NextResponse.json(
      { message: "Authentication is required." },
      { status: HttpStatusCode.Unauthorized },
    );
  }

  try {
    const response = await axios.get<unknown>(
      `${API_ENDPOINT}${API_PREFIX}/orders`,
      {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 10_000,
      },
    );

    return NextResponse.json(
      { message: "OK", data: response.data },
      {
        status: HttpStatusCode.Ok,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error: unknown) {
    const message = axios.isAxiosError<{ message?: unknown }>(error)
      ? typeof error.response?.data?.message === "string"
        ? error.response.data.message
        : "Unable to get orders. Please try again."
      : "Unable to get orders. Please try again.";

    return NextResponse.json(
      { message },
      {
        status:
          axios.isAxiosError(error) && error.response
            ? error.response.status
            : HttpStatusCode.ServiceUnavailable,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}

export async function POST(request: Request) {
  const token = (await cookies()).get("auth_token")?.value;
  if (!token) {
    return NextResponse.json(
      { message: "Authentication is required." },
      { status: HttpStatusCode.Unauthorized },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const payload = CreateOrderRequestSchema.safeParse(body);
  if (!payload.success) {
    return NextResponse.json(
      {
        message:
          "Provide a valid product, an order number of 1-20 characters, and a quantity greater than 0.",
      },
      { status: HttpStatusCode.BadRequest },
    );
  }

  try {
    const response = await axios.post<unknown>(
      `${API_ENDPOINT}${API_PREFIX}/orders`,
      payload.data,
      {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 10_000,
      },
    );

    return NextResponse.json(
      { message: "OK", data: response.data },
      {
        status: HttpStatusCode.Created,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error: unknown) {
    const message = axios.isAxiosError<{ message?: unknown }>(error)
      ? typeof error.response?.data?.message === "string"
        ? error.response.data.message
        : "Unable to create the order. Please try again."
      : "Unable to create the order. Please try again.";

    return NextResponse.json(
      { message },
      {
        status:
          axios.isAxiosError(error) && error.response
            ? error.response.status
            : HttpStatusCode.ServiceUnavailable,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
