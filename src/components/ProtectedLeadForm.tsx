"use client";
import { FormEvent, FormHTMLAttributes, useEffect, useRef, useState } from "react";

type Captcha = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  execute: (id: string, options: { async: true }) => Promise<{ response: string }>;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
type CaptchaWindow = Window & { hcaptcha?: Captcha; optimumCaptchaReady?: () => void };
let captchaLoader: Promise<Captcha> | undefined;
function loadCaptcha() {
  if (!captchaLoader) captchaLoader = new Promise<Captcha>((resolve, reject) => {
    const target = window as CaptchaWindow;
    if (target.hcaptcha) { resolve(target.hcaptcha); return; }
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => fail(), 15000);
    const fail = () => {
      window.clearTimeout(timeout);
      script.remove();
      captchaLoader = undefined;
      reject(new Error("Verification could not load."));
    };
    target.optimumCaptchaReady = () => {
      window.clearTimeout(timeout);
      if (target.hcaptcha) resolve(target.hcaptcha); else fail();
    };
    script.src = "https://js.hcaptcha.com/1/api.js?onload=optimumCaptchaReady&render=explicit&recaptchacompat=off";
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return captchaLoader;
}
export default function ProtectedLeadForm({children, onSubmit, ...props}: FormHTMLAttributes<HTMLFormElement>) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string>();
  const verified = useRef(false);
  const pending = useRef(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let disposed = false;
    void loadCaptcha().then(api => {
      if (!disposed && container.current) widget.current = api.render(container.current, {
        sitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2", size: "invisible",
      });
    }).catch(() => { /* A fresh load is attempted when the visitor submits. */ });
    return () => {
      disposed = true;
      if (widget.current) (window as CaptchaWindow).hcaptcha?.remove(widget.current);
      widget.current = undefined;
    };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    if (verified.current) { onSubmit?.(event); return; }
    onSubmit?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const name = form.elements.namedItem("name") as HTMLInputElement | null;
    const phone = (form.elements.namedItem("phone") || form.elements.namedItem("phone number")) as HTMLInputElement | null;
    if (name && !name.value.trim()) name.setCustomValidity("Please enter your name.");
    if (phone) {
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) phone.setCustomValidity("Please enter a valid phone number, including area code.");
    }
    if (!form.reportValidity()) return;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      const api = await loadCaptcha();
      if (!widget.current && container.current) widget.current = api.render(container.current, {
        sitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2", size: "invisible",
      });
      if (!widget.current) throw new Error("Verification unavailable");
      const { response } = await api.execute(widget.current, { async: true });
      if (!response) throw new Error("Verification failed");
      const token = form.querySelector<HTMLTextAreaElement>('[name="h-captcha-response"]');
      if (!token) throw new Error("Verification unavailable");
      token.value = response;
      verified.current = true;
      form.requestSubmit();
      verified.current = false;
      api.reset(widget.current);
    } catch {
      setError("We couldn’t complete verification. Please try again, or call 516-495-4908.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return <form {...props} onSubmit={submit} aria-busy={busy} onInput={event => {
    const field = event.target;
    if (field instanceof HTMLInputElement && ["name", "phone", "phone number"].includes(field.name)) field.setCustomValidity("");
    props.onInput?.(event);
  }}>
    {children}
    <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" style={{display: "none"}} />
    <div ref={container} />
    {busy && <p role="status" className="text-center text-xs text-[#6e5948]">Verifying your request…</p>}
    {error && <p role="alert" className="text-center text-sm text-[#750c32]">{error}</p>}
    <p className="text-center text-[10px] leading-relaxed text-[#786653]">Protected by hCaptcha. Its <a className="underline" href="https://www.hcaptcha.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> and <a className="underline" href="https://www.hcaptcha.com/terms" target="_blank" rel="noreferrer">Terms</a> apply.</p>
  </form>;
}


