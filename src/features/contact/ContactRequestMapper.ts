import type { ContactRequest } from "./domain/ContactRequest";

/** Traduce los campos del formulario HTML al modelo ContactRequest. */
export class ContactRequestMapper {
  toRequest(data: FormData): ContactRequest {
    const text = (field: string): string => {
      const value = data.get(field);
      return typeof value === "string" ? value.trim() : "";
    };

    return {
      name: text("nombre"),
      email: text("email"),
      brand: text("marca"),
      instagram: text("instagram"),
      services: data.getAll("servicio").filter((v): v is string => typeof v === "string"),
      message: text("mensaje"),
    };
  }
}
