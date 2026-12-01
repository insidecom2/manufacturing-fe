import axios from "axios";
import z from "zod";

const ProductMaterialsSchema = z.object({
  id: z.string(),
  material_name: z.string(),
  unit: z.string(),
  quantity_per_product: z.number(),
});

const ProductWorkflowsSchema = z.object({
  id: z.string(),
  workflow_name: z.string(),
  sequence_number: z.number(),
  output_quantity_per_product: z.number().nullable(),
  output_unit: z.string().nullable(),
  materials: z.array(ProductMaterialsSchema),
});

export const ProductResponseSchema = z.object({
  id: z.string(),
  product_name: z.string(),
  description: z.string().nullable(),
  status: z.string(),
  created_at: z.string().nullable(),
  updated_at: z.string().nullable(),
  materials: z.array(ProductMaterialsSchema),
  workflows: z.array(ProductWorkflowsSchema),
});

export const ProductListResponseSchema = z.object({
  message: z.string(),
  data: z.array(ProductResponseSchema),
});

export type ProductResponse = z.infer<typeof ProductResponseSchema>;

export async function getProducts(): Promise<ProductResponse[]> {
  try {
    const response = await axios.get<unknown>("/api/products");
    const parsedResponse = ProductListResponseSchema.safeParse(response.data);

    if (!parsedResponse.success) {
      throw new Error("The products service returned an invalid response.");
    }

    return parsedResponse.data.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      const message = error.response?.data?.message;
      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to load products. Please try again.",
      );
    }

    throw error;
  }
}

export const CreateProductMaterialSchema = z.object({
  key: z.string().trim().min(1).max(100),
  material_name: z.string().trim().min(1, "Material name is required.").max(255),
  unit: z.string().trim().min(1, "Material unit is required.").max(50),
  quantity_per_product: z.number().positive("Material quantity must be greater than 0."),
});

export const CreateProductWorkflowSchema = z.object({
  workflow_name: z.string().trim().min(1, "Workflow name is required.").max(255),
  sequence_number: z.number().int().positive("Sequence number must be at least 1."),
  output_quantity_per_product: z
    .number()
    .positive("Workflow output quantity must be greater than 0."),
  output_unit: z.string().trim().min(1, "Workflow output unit is required.").max(50),
  material_keys: z.array(z.string().trim().min(1).max(100)).min(1, "Select at least one material for each workflow."),
});

export const CreateProductRequestSchema = z
  .object({
    product_name: z.string().trim().min(1, "Product name is required.").max(255),
    description: z.string().trim().optional(),
    status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
    materials: z.array(CreateProductMaterialSchema).min(1, "Add at least one material."),
    workflows: z.array(CreateProductWorkflowSchema).min(1, "Add at least one workflow."),
  })
  .superRefine((payload, context) => {
    const materialKeys = new Set<string>();

    payload.materials.forEach((material, index) => {
      if (materialKeys.has(material.key)) {
        context.addIssue({
          code: "custom",
          path: ["materials", index, "key"],
          message: "Material keys must be unique.",
        });
      }
      materialKeys.add(material.key);
    });

    payload.workflows.forEach((workflow, workflowIndex) => {
      const seenKeys = new Set<string>();
      workflow.material_keys.forEach((key, keyIndex) => {
        if (!materialKeys.has(key)) {
          context.addIssue({
            code: "custom",
            path: ["workflows", workflowIndex, "material_keys", keyIndex],
            message: "A workflow references an unknown material.",
          });
        }
        if (seenKeys.has(key)) {
          context.addIssue({
            code: "custom",
            path: ["workflows", workflowIndex, "material_keys", keyIndex],
            message: "A workflow cannot use the same material twice.",
          });
        }
        seenKeys.add(key);
      });
    });
  });

export const CreateProductResponseSchema = z.object({
  message: z.string(),
  data: ProductResponseSchema,
});

export type CreateProductRequest = z.infer<typeof CreateProductRequestSchema>;

export async function createProduct(payload: CreateProductRequest): Promise<ProductResponse> {
  try {
    const response = await axios.post<unknown>("/api/products", payload);
    const parsedResponse = CreateProductResponseSchema.safeParse(response.data);

    if (!parsedResponse.success) {
      throw new Error("The products service returned an invalid response.");
    }

    return parsedResponse.data.data;
  } catch (error) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
      const message = error.response?.data?.message;
      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to create the product. Please try again.",
      );
    }

    throw error;
  }
}
