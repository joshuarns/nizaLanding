"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions";

const field =
  "w-full rounded-[3px] border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-[15px] text-ink outline-none transition focus:border-white focus:bg-white focus:ring-2 focus:ring-white/60";
const label = "mb-1 block text-[13px] font-medium text-white";
const req = <span className="text-[#ffd0b8]">*</span>;

export function LeadForm() {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null);

  if (state?.ok) {
    return <p className="text-center font-display text-2xl font-bold text-white">{state.message}</p>;
  }

  return (
    <form action={action} className="grid w-full max-w-[500px] grid-cols-2 gap-x-4 gap-y-5">
      <div>
        <label htmlFor="firstname" className={label}>Nombre{req}</label>
        <input id="firstname" name="firstname" required autoComplete="given-name" className={field} />
      </div>
      <div>
        <label htmlFor="lastname" className={label}>Apellidos{req}</label>
        <input id="lastname" name="lastname" required autoComplete="family-name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Correo electrónico{req}</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Teléfono</label>
        <div className="flex gap-1">
          <select name="country" aria-label="Código de país" className={`${field} w-[70px] px-1`} defaultValue="MX">
            <option value="MX">🇲🇽</option>
            <option value="US">🇺🇸</option>
          </select>
          <input id="phone" name="phone" type="tel" defaultValue="+52" autoComplete="tel" className={field} />
        </div>
      </div>
      <div className="col-span-2">
        <label htmlFor="model" className={label}>Modelo de interés{req}</label>
        <select id="model" name="model" required defaultValue="" className={field}>
          <option value="" disabled>Por favor, selecciona</option>
          <option>Prototipo Allure</option>
          <option>Prototipo Elan</option>
        </select>
      </div>
      <div className="col-span-2">
        <label htmlFor="comments" className={label}>Comentarios</label>
        <textarea id="comments" name="comments" rows={3} className={field} />
      </div>
      {state && !state.ok && <p className="col-span-2 text-sm font-semibold text-white">{state.message}</p>}
      <div className="col-span-2 flex justify-end">
        <button
          type="submit"
          disabled={pending}
          className="rounded-[3px] bg-black px-6 py-2.5 text-sm font-bold text-white transition hover:bg-ink disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Enviar"}
        </button>
      </div>
    </form>
  );
}
