"use client";
import { FormEvent, FormHTMLAttributes } from "react";

export default function ProtectedLeadForm({children, onSubmit, ...props}: FormHTMLAttributes<HTMLFormElement>) {
  function submit(event: FormEvent<HTMLFormElement>) {
    onSubmit?.(event);
    if (event.defaultPrevented) return;
    const form = event.currentTarget;
    const name = form.elements.namedItem("name") as HTMLInputElement | null;
    const phone = (form.elements.namedItem("phone") || form.elements.namedItem("phone number")) as HTMLInputElement | null;
    if (name && !name.value.trim()) name.setCustomValidity("Please enter your name.");
    if (phone) {
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) phone.setCustomValidity("Please enter a valid phone number, including area code.");
    }
    if (!form.reportValidity()) event.preventDefault();
  }
  return <form {...props} onSubmit={submit} onInput={event => {
    const field = event.target;
    if (field instanceof HTMLInputElement && ["name", "phone", "phone number"].includes(field.name)) field.setCustomValidity("");
    props.onInput?.(event);
  }}>
    {children}
    <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" style={{display: "none"}} />
  </form>;
}
