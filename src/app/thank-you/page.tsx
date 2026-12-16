"use client";



import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import "./thank-you.css";


declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}


const formNames: Record<string, string> = {
  contact: "contact_form",
  homepage: "homepage_chat_form",
  "discount-popup": "discount_popup_form",
};


export default function ThankYouPage() {
  const searchParams = useSearchParams();
  const submittedForm = searchParams.get("form") ?? "contact";
  const leadForm = formNames[submittedForm] ?? "contact_form";


  const isPreview = searchParams.get("preview") === "1";


  useEffect(() => {
    if (isPreview || !/^(www\.)?optimumlaserhairremoval\.com$/.test(window.location.hostname)) return;
    let submission: { id: string; created: number };
    try {
      const stored = sessionStorage.getItem("optimum_pending_lead");
      if (!stored) return;
      submission = JSON.parse(stored);
      if (!submission.id || Date.now() - submission.created > 60 * 60 * 1000) return;
      sessionStorage.removeItem("optimum_pending_lead");
    } catch { return; }
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));
    window.dataLayer.push({
      event: "generate_lead",
      lead_form: leadForm,
      lead_type: "form_submission",
    });
    window.gtag("event", "conversion", {
      send_to: "AW-397121812/CqaHCJPbrq0dEJSyrr0B",
      transaction_id: submission.id,
      value: 0,
      currency: "USD",
    });
  }, [leadForm, isPreview]);


  return (
    <main id="thank-you-page">
      
      <section className="confirmation" aria-labelledby="confirmation-title">
        <div className="check" aria-hidden="true">✓</div>

        <h1 id="confirmation-title">Thank you.<br/><em>Let’s talk soon.</em></h1>
        <p>Your request has been submitted. Thank you for taking the first step with Optimum Laser.</p>
        <div className="actions"><a href="https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&amp;guid=dc3faad1-130b-4594-9fd0-27c386264ba3&amp;customerId=29772" className="primary">Book Online</a><a href="tel:5164954908" className="secondary">Call our team</a></div>
      </section>
      <div className="visit">1180 Northern Blvd, Suite 202 · Manhasset, NY 11030<br/><a href="https://www.google.com/maps/search/?api=1&query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noreferrer">Get directions ↗</a></div>
    </main>
  );
}




