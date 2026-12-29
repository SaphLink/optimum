"use client";
import { modal } from "@/components/modal";
import { IoCloseSharp } from "react-icons/io5";
import React, { useCallback, useEffect, useRef } from "react";
const booking = "https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772";
function PopupOffer({close}: {close: () => void}){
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
#ol-winter .rates{margin:18px 0 10px;border-top:1px solid #e6d6c8}
#ol-winter .rates>div{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 0;border-bottom:1px solid #e6d6c8}
#ol-winter b{font-weight:600;font-size:18px}#ol-winter strong{font:normal 28px Georgia}#ol-winter del{margin-right:12px;color:#815f51}
#ol-winter .note{font-size:14px;color:#694b40;margin:6px 0}
#ol-winter a{display:block;width:100%;margin:10px 0 0;border:1px solid #482d25;border-radius:40px;padding:15px 12px;font:600 16px/1.25 'Segoe UI',Arial,sans-serif;text-decoration:none;color:#482d25}
#ol-winter a.primary{background:#482d25;color:white}#ol-winter a:hover{background:#794937;color:white}
@media(max-width:760px){#ol-winter{padding:42px 19px 20px}#ol-winter .season{font-size:10px}#ol-winter b{font-size:16px}#ol-winter strong{font-size:23px}#ol-winter del{font-size:14px;margin-right:6px}}
    `}</style>
    <p className="season">HOLIDAY WINTER SPECIAL</p>
    <h2 id="popup-special-title"><span>Up to <strong className="discount">50% OFF</strong></span></h2>
    <p>Select laser hair removal packages</p>
    <div className="rates">
      <div><b>Brazilian</b><span><del>$200</del><strong>$99</strong></span></div>
      <div><b>Full Face</b><span><del>$150</del><strong>$83</strong></span></div>
    </div>
    <p className="note">Approx. per session with a six-session package.</p>
    <a className="primary" href="/special-offers">View All Offers →</a>
    <a href={booking}>Book an Appointment</a>
    <p style={{fontSize:14,marginTop:17}}>Have questions about pricing?</p>
    <button type="button" style={{fontWeight:600,textDecoration:"underline",textUnderlineOffset:4,color:"#773d2b",padding:6,minHeight:44}} onClick={() => {
      close();
      window.setTimeout(() => {
        const section = document.getElementById("estimate");
        section?.focus({preventScroll:true});
        section?.scrollIntoView({block:"start",behavior:"instant" as ScrollBehavior});
      },100);
    }}>Get a personalized quote →</button>
  </div>;
}

export function useOfferPopup(onExit?: () => void) {
  const shown = useRef(false);
  const open = useRef(false);

  const openOffer = useCallback(() => {
    if (open.current) return;
    shown.current = true;
    open.current = true;
    void modal(({ show, proceed }: any) => <div className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-6"><div className={show ? "absolute inset-0 bg-[#271b15]/65 backdrop-blur-[2px]" : "pointer-events-none absolute inset-0 opacity-0"} onClick={proceed} /><section aria-labelledby="popup-special-title" aria-modal="true" className={"relative w-full max-w-[480px] max-h-[94dvh] overflow-y-auto rounded-[23px] bg-[#fffdfb] text-[#35281e] shadow-2xl transition " + (show ? "pointer-events-auto" : "pointer-events-none opacity-0")} role="dialog"><button aria-label="Close winter special" className="absolute right-1 top-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-[#35281e]" onClick={proceed} type="button"><IoCloseSharp className="text-2xl" /></button><PopupOffer close={() => proceed()} /></section></div>).then(onExit).finally(() => { open.current = false; });
  }, [onExit]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!shown.current && !document.querySelector("#estimate:focus-within, #estimate[data-started]")) openOffer();
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [openOffer]);

  return openOffer;
}




