"use client";

import { useActionState } from "react";
import { saludar, FormState } from "../actions";
import SubmitButton from "./SubmitButton";

const initialState: FormState = {
  success: false,
  message: "",
};

export default function NameForm() {
  const [state, formAction] = useActionState(saludar, initialState);

  return (
    <form action={formAction} className="form">
      <label htmlFor="nombre" className="label">
        Nombre
      </label>

      <input
        id="nombre"
        name="nombre"
        type="text"
        placeholder="Escribí tu nombre"
        className="input"
        required
      />

      <SubmitButton />

      {state.message && (
        <p
          className={`message ${state.success ? "success" : "error"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
