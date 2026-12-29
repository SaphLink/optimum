"use client";

import "./popup.css";
import ProtectedLeadForm from "@/components/ProtectedLeadForm";
import { modal } from "@/components/modal";
import { IoCloseSharp } from "react-icons/io5";
import React, { useCallback, useEffect, useRef } from "react";

const sans = { fontFamily: "Aptos, Segoe UI, sans-serif" };
const fieldClass = "min-h-[44px] w-full rounded-xl border border-[#e1c9b5] bg-white px-3 text-[16px] text-[#35281e] focus:outline-none focus:ring-4 focus:ring-[#d8b18c]/50";
const buttonClass = "min-h-[44px] w-full rounded-xl bg-[#750c32] px-5 py-4 text-center font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ae7c50]";

function PopupOffer() {
  return <div className="consultation-popup overflow-y-auto text-center" style={sans}>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;750&amp;family=Playfair+Display:ital,wght@1,500&amp;display=swap" />
    <h2 className="text-[clamp(22px,6vw,28px)] font-medium leading-[1.14] [text-wrap:balance] text-[#35281e]" id="popup-special-title" style={{ fontFamily: "DM Sans, Segoe UI, sans-serif" }}><span className="mb-1 block text-[1.2em]">Up to <strong className="font-[750] text-[#750c32]">50% OFF</strong></span> Select Laser Hair Removal Packages</h2>
    <p className="mt-2 text-[17px] font-medium italic text-[#8a593d]" style={{ fontFamily: "Playfair Display, Georgia, serif" }}>Limited Time Deal</p>
    <ProtectedLeadForm action="https://api.web3forms.com/submit" style={{marginTop:0}} className="consultation-popup-form text-left" method="POST">
      <input name="access_key" type="hidden" value="a716156d-540b-46e2-b5c5-92fe9efc84c5" /><input name="redirect" type="hidden" value="https://optimumlaserhairremoval.com/thank-you?form=discount-popup" /><input name="from_name" type="hidden" value="Optimum Laser Website" /><input name="subject" type="hidden" value="New Optimum Laser lead — popup" /><input name="form_source" type="hidden" value="Discount popup" /><input name="form_name" type="hidden" value="popup" /><input name="offer" type="hidden" value="Discount popup" /><input aria-hidden="true" autoComplete="off" style={{display:"none"}} className="hidden" name="_honey" tabIndex={-1} type="text" />
      <label className="text-[12px] font-bold text-[#35281e]">Full name<input autoComplete="name" className={fieldClass + " mt-1"} maxLength={100} name="name" required /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Mobile number<input autoComplete="tel" className={fieldClass + " mt-1"} inputMode="tel" maxLength={30} minLength={7} name="phone" required type="tel" /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Email address (optional)<input autoComplete="email" className={fieldClass + " mt-1"} maxLength={254} name="email" type="email" /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Treatment area<select name="treatment_area" required defaultValue="" className={fieldClass + " mt-1"}><option value="">Select an area</option><option>Face</option><option>Underarms</option><option>Arms</option><option>Legs</option><option>Brazilian</option><option>Chest &amp; Abs</option><option>Full Back</option><option>Shoulders</option><option>Neck</option><option>Multiple Areas</option></select></label>
      <button className={buttonClass} type="submit">Get My Discount Now</button>
    </ProtectedLeadForm>
  </div>;
}

export function useOfferPopup(onExit?: () => void) {
  const shown = useRef(false);
  const open = useRef(false);

  const openOffer = useCallback(() => {
    if (open.current) return;
    shown.current = true;
    open.current = true;
    void modal(({ show, proceed }: any) => <div className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-6" style={sans}><div className={show ? "absolute inset-0 bg-[#35281e]/45 backdrop-blur-[2px]" : "pointer-events-none absolute inset-0 opacity-0"} onClick={proceed} /><section aria-labelledby="popup-special-title" aria-modal="true" className={"relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#eadbcd] bg-[#fffdfb] text-[#35281e] shadow-2xl transition " + (show ? "pointer-events-auto" : "pointer-events-none opacity-0")} role="dialog"><button aria-label="Close discount offer" className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#eadbcd] bg-[#fffdfb] text-[#35281e]" onClick={proceed} type="button"><IoCloseSharp className="text-2xl" /></button><PopupOffer /></section></div>).then(onExit).finally(() => { open.current = false; });
  }, [onExit]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!shown.current && !document.querySelector("#estimate:focus-within, #estimate[data-started]")) openOffer();
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [openOffer]);

  return openOffer;
}




