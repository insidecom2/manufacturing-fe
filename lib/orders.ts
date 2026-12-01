import axios from "axios";
import z from "zod";

const OrderWorkflowStepResponseSchema = z.object({
  id: z.string(),
  product_workflow_id: z.string(),
  workflow_name: z.string(),
  sequence_number: z.number(),
  required_quantity: z.number(),
  output_unit: z.string().nullable(),
  completed_quantity: z.number(),
  defect_quantity: z.number(),
  status: z.string(),
});

export const OrderResponseSchema = z.object({
  id: z.string(),
  product_id: z.string(),
  order_number: z.string(),
  order_quantity: z.number(),
  status: z.string(),
  created_at: z.string().nullable(),
  workflow_steps: z.array(OrderWorkflowStepResponseSchema),
});

export const OrderListResponseSchema = z.object({
  message: z.string(),
  data: z.array(OrderResponseSchema),
});

export const CreateOrderRequestSchema = z.object({
  product_id: z.string().uuid(),
  order_number: z.string().trim().min(1).max(20),
  order_quantity: z.number().positive().max(99_999_999.99),
});

export const CreateOrderResponseSchema = z.object({
  message: z.string(),
  data: OrderResponseSchema,
});

export type OrderResponse = z.infer<typeof OrderResponseSchema>;
export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>;

export async function getOrders(): Promise<OrderResponse[]> {
  try {
    const response = await axios.get<unknown>("/api/orders");
    const parsedResponse = OrderListResponseSchema.safeParse(response.data);

    if (!parsedResponse.success) {
      throw new Error("The orders service returned an invalid response.");
    }

    return parsedResponse.data.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      const message = error.response?.data?.message;
      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to load orders. Please try again.",
      );
    }

    throw error;
  }
}

export async function createOrder(
  payload: CreateOrderRequest,
): Promise<OrderResponse> {
  try {
    const response = await axios.post<unknown>("/api/orders", payload);
    const parsedResponse = CreateOrderResponseSchema.safeParse(response.data);

    if (!parsedResponse.success) {
      throw new Error("The orders service returned an invalid response.");
    }

    return parsedResponse.data.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      const message = error.response?.data?.message;
      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to create the order. Please try again.",
      );
    }

    throw error;
  }
}
