"use server";

export type FormState = {
  success: boolean;
  message: string;
};

export async function saludar(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const nombre = formData.get("nombre");


  if (!nombre || typeof nombre !== "string") {
    return {
      success: false,
      message: "El nombre es obligatorio",
    };
  }

  if (nombre.trim().length < 3) {
    return {
      success: false,
      message: "El nombre debe tener al menos 3 caracteres",
    };
  }


  console.log("Nombre válido:", nombre);

  return {
    success: true,
    message: `Hola ${nombre}, enviado correctamente `,
  };
}
