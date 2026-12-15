"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getActionUser } from "@/lib/authorization";
import { saveProductImage } from "@/lib/product-image";
import { createDevice, updateAdminDevice, updateOwnedDevice } from "@/services/devices";
import { deviceSchema, adminDeviceSchema } from "@/validations/device";

export async function createDeviceAction(_previousState, formData) {
  const user = await getActionUser();
  if (!user) return { message: "Entre na sua conta para cadastrar um produto." };

  const values = {
    deviceType: formData.get("deviceType"),
    description: formData.get("description"),
    category: formData.get("category"),
    condition: formData.get("condition"),
    city: formData.get("city"),
    additionalInfo: formData.get("additionalInfo"),
  };
  const result = deviceSchema.safeParse(values);
  if (!result.success) return { errors: z.flattenError(result.error).fieldErrors, values };

  let photo;
  try {
    photo = await saveProductImage(formData.get("photo"));
  } catch (error) {
    return { message: error.message, values };
  }

  try {
    await createDevice(user.id, { ...result.data, photo });
  } catch {
    return { message: "Não foi possível cadastrar o produto agora. Tente novamente." , values };
  }
  revalidatePath("/adote");
  revalidatePath("/perfil/produtos");
  return { success: true, message: "Produto cadastrado e disponível para reserva!" };
}

export async function updateDeviceAction(_previousState, formData) {
  const user = await getActionUser();
  if (!user) return { message: "Entre na sua conta para editar seu produto." };
  const id = Number(formData.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) return { message: "Produto inválido." };
  const values = {
    deviceType: formData.get("deviceType"), description: formData.get("description"),
    category: formData.get("category"), condition: formData.get("condition"),
    city: formData.get("city"), additionalInfo: formData.get("additionalInfo"),
  };
  const result = deviceSchema.safeParse(values);
  if (!result.success) return { errors: z.flattenError(result.error).fieldErrors, values };
  let photo = formData.get("currentPhoto");
  const imageFile = formData.get("photo");
  if (imageFile?.size > 0) {
    try { photo = await saveProductImage(imageFile); }
    catch (error) { return { message: error.message, values }; }
  }
  try {
    const updated = await updateOwnedDevice(user.id, id, { ...result.data, photo });
    if (!updated) return { message: "Este produto não pode ser editado agora. Verifique se ainda está disponível." };
  } catch {
    return { message: "Não foi possível atualizar o produto agora. Tente novamente.", values };
  }
  revalidatePath("/adote");
  revalidatePath("/perfil/produtos");
  revalidatePath(`/doacoes/${id}/editar`);
  return { success: true, message: "Produto atualizado com sucesso." };
}

export async function updateAdminDeviceAction(_previousState, formData) {
  const user = await getActionUser();
  if (!user || user.role !== "admin") return { message: "Ação disponível apenas para administradores." };
  const id = Number(formData.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) return { message: "Produto inválido." };
  const result = adminDeviceSchema.safeParse({
    deviceType: formData.get("deviceType"), description: formData.get("description"),
    category: formData.get("category"), condition: formData.get("condition"),
    city: formData.get("city"), additionalInfo: formData.get("additionalInfo"),
    status: formData.get("status"),
  });
  if (!result.success) return { message: "Confira os campos obrigatórios e tente novamente." };
  try {
    await updateAdminDevice(id, result.data);
  } catch (error) {
    return { message: error.message || "Não foi possível atualizar o produto." };
  }
  revalidatePath("/admin/produtos");
  revalidatePath("/adote");
  revalidatePath("/perfil/produtos");
  return { success: true, message: "Produto atualizado." };
}
