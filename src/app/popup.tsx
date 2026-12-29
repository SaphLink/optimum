"use client";
import { modal } from "@/components/modal";
import { IoCloseSharp } from "react-icons/io5";
import React, { useCallback, useEffect, useRef } from "react";
import ProtectedLeadForm from "@/components/ProtectedLeadForm";
function PopupOffer(){
  return <div id="ol-winter">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;750&amp;display=swap" />
    <style>{`
#ol-winter{position:relative;padding:40px 32px 25px;text-align:center;color:#39271f;background:linear-gradient(154deg,#f9e7d4,#fffaf5 60%);font:16px/1.5 'Segoe UI',Arial,sans-serif}
#ol-winter p{margin:0;font:inherit}#ol-winter .season{font:bold 11px/1.5 Arial;letter-spacing:2px;color:#854931}
#ol-winter h2{font:500 26px/1.15 "DM Sans","Segoe UI",sans-serif!important;letter-spacing:normal;color:#35281e;margin:8px 0 14px}
#ol-winter h2>span{display:block;font-size:1.2em;font-family:inherit;font-weight:500}
#ol-winter h2 .discount{font-family:inherit;font-size:inherit;font-weight:750;color:#750c32}
@media(max-width:640px){#ol-winter h2{font-size:22px!important}}
@media(max-height:700px){#ol-winter h2{font-size:21px!important}}
@media(max-height:450px) and (min-width:600px){#ol-winter h2{font-size:18px!important}}

#ol-winter form{display:grid;gap:10px;text-align:left}
#ol-winter label{display:block;font:600 13px/1.35 "Segoe UI",Arial;min-width:0}
#ol-winter input:not([type=hidden]):not([type=checkbox]),#ol-winter select{display:block;background:white;color:#35281e;width:100%;padding:9px 12px;border:1px solid #d8bfa8;border-radius:9px;min-height:44px;margin-top:4px;font:16px "Segoe UI",Arial}
#ol-winter button{background:#482d25;color:#fff;border-radius:40px;font-weight:700;min-height:50px;margin-top:5px}
#ol-winter small{text-align:center;line-height:1.35;font-size:12px;color:#684c3d}
@media(max-width:640px),(max-height:750px){#ol-winter{padding:40px 19px 16px}#ol-winter form{gap:7px}#ol-winter .season{font-size:10px}}
`}</style>
    <p className="season">HOLIDAY WINTER SPECIAL</p>
<h2 className="text-[clamp(22px,6vw,28px)] font-medium leading-[1.14] [text-wrap:balance] text-[#35281e]" id="popup-special-title" style={{ fontFamily: "DM Sans, Segoe UI, sans-serif" }}><span className="mb-1 block text-[1.2em]">Up to <strong className="font-[750] text-[#750c32]">50% OFF</strong></span> Select Laser Hair Removal Packages</h2>
<ProtectedLeadForm action="https://api.web3forms.com/submit" className="consultation-popup-form text-left" method="POST">
      <input name="access_key" type="hidden" value="a716156d-540b-46e2-b5c5-92fe9efc84c5" /><input name="redirect" type="hidden" value="https://optimumlaserhairremoval.com/thank-you?form=discount-popup" /><input name="from_name" type="hidden" value="Optimum Laser Website" /><input name="subject" type="hidden" value="New Optimum Laser lead — popup" /><input name="form_source" type="hidden" value="Up to 50% off select laser hair removal packages" /><input name="form_name" type="hidden" value="popup" /><input name="offer" type="hidden" value="Up to 50% off select laser hair removal packages" /><input aria-hidden="true" autoComplete="off" className="hidden" name="_honey" tabIndex={-1} type="text" />
      <label className="text-[12px] font-bold text-[#35281e]">Full name<input autoComplete="name"  maxLength={100} name="name" required /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Mobile number<input autoComplete="tel"  inputMode="tel" maxLength={30} minLength={7} name="phone" required type="tel" /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Email address (optional)<input autoComplete="email"  maxLength={254} name="email" type="email" /></label>
      <label className="text-[12px] font-bold text-[#35281e]">Treatment area<select name="treatment_area" required defaultValue="" ><option value="">Select an area</option><option>Face</option><option>Underarms</option><option>Arms</option><option>Legs</option><option>Brazilian</option><option>Chest &amp; Abs</option><option>Full Back</option><option>Shoulders</option><option>Neck</option><option>Multiple Areas</option></select></label>
      <button  type="submit">Get My Discount Now</button>
    <small>By submitting, you agree to receive texts about your inquiry. Message and data rates may apply. Reply STOP to opt out.</small></ProtectedLeadForm>
  </div>;
}

export function useOfferPopup(onExit?: () => void) {
  const shown = useRef(false);
  const open = useRef(false);

  const openOffer = useCallback(() => {
    if (open.current) return;
    shown.current = true;
    open.current = true;
    void modal(({ show, proceed }: any) => <div className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-6"><div className={show ? "absolute inset-0 bg-[#271b15]/65 backdrop-blur-[2px]" : "pointer-events-none absolute inset-0 opacity-0"} onClick={proceed} /><section aria-labelledby="popup-special-title" aria-modal="true" className={"relative w-full max-w-[480px] max-h-[94dvh] overflow-y-auto rounded-[23px] bg-[#fffdfb] text-[#35281e] shadow-2xl transition " + (show ? "pointer-events-auto" : "pointer-events-none opacity-0")} role="dialog"><button aria-label="Close winter special" className="absolute right-1 top-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-[#35281e]" onClick={proceed} type="button"><IoCloseSharp className="text-2xl" /></button><PopupOffer /></section></div>).then(onExit).finally(() => { open.current = false; });
  }, [onExit]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!shown.current && !document.querySelector("#estimate:focus-within, #estimate[data-started]")) openOffer();
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [openOffer]);

  return openOffer;
}




