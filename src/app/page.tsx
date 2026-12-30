/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProtectedLeadForm from "@/components/ProtectedLeadForm";
import ResultsCarousel from "@/components/ResultsCarousel";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useOfferPopup } from "./popup";

const serif = { fontFamily: "Georgia, Times New Roman, serif" };
const bookingUrl = "https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772";

function WhyStrip() {
  return <div className="ol-why-strip"><ul aria-label="Why Optimum Laser">
        {["15+ Years of Expertise", "4.9★ Google Rating", "300+ Reviews", "Safe for All Skin Types"].map(highlight => (
          <li key={highlight}><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="m6.7 12 3.5 3.5 7.1-7.2" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>{highlight}</span></li>
        ))}
      </ul></div>;
}

export default function Home() {
  const montage = useRef<HTMLVideoElement>(null);
  const [showPackageOffer, setShowPackageOffer] = useState(false);
  const revealPackageOffer = useCallback(() => setShowPackageOffer(true), []);
  const openOffer = useOfferPopup(revealPackageOffer);

  useEffect(() => {
    const video = montage.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      video.autoplay = !reducedMotion.matches;
      if (reducedMotion.matches) video.pause();
      else void video.play().catch(() => {});
    };
    video.muted = true;
    syncPlayback();
    reducedMotion.addEventListener("change", syncPlayback);
    return () => reducedMotion.removeEventListener("change", syncPlayback);
  }, []);

  return <main className="min-h-screen bg-[#fbf0df] pb-[calc(80px+env(safe-area-inset-bottom))] text-[#35281e] sm:pb-0">
    {showPackageOffer && (
      <aside
        aria-label="Laser packages offer"
        className="fixed left-3 bottom-[calc(92px+env(safe-area-inset-bottom))] z-[90] grid w-[151px] max-w-[calc(100%-24px)] grid-cols-[31px_minmax(0,1fr)_31px] items-center rounded-full lg:w-[207px] lg:grid-cols-[42px_minmax(0,1fr)_42px] border border-[#ecd0ad]/40 bg-[#35281e] text-[#fff9f2] shadow-lg sm:bottom-5 sm:left-5"
      >
        <button type="button" onClick={openOffer} aria-haspopup="dialog" className="col-start-2 row-start-1 flex min-h-[44px] min-w-0 flex-col items-center justify-center text-center text-[11px] font-bold leading-tight focus-visible:underline lg:min-h-[60px] lg:text-[14px]">
          <span className="whitespace-nowrap text-[#ecd0ad]">UP TO 50% OFF</span>
          <span className="whitespace-nowrap">LASER PACKAGES</span>
        </button>
        <button
          type="button"
          aria-label="Dismiss laser packages offer"
          onClick={() => setShowPackageOffer(false)}
          className="col-start-3 row-start-1 grid h-[44px] w-full place-items-center rounded-full text-base lg:h-[60px] lg:text-xl hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ecd0ad]"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </aside>
    )}
    <section className="pt-[102px] lg:pt-[161px]" aria-labelledby="homepage-video-title">
      <div className="relative isolate grid aspect-video w-full items-end lg:max-h-[70vh]">
        <video
          ref={montage}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain lg:object-cover"
          style={{ filter: "saturate(0.84) contrast(1.04) brightness(1.035)" }}
          src="/videos/optimum-homepage.mp4"
          poster="/videos/optimum-homepage-poster.webp"
          preload="auto"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241b15]/80 via-transparent to-transparent" />
        <div className="relative grid justify-items-center gap-2 px-4 pb-4 text-center text-white sm:gap-4 sm:pb-9">
          <h1 id="homepage-video-title" className="text-[clamp(1.55rem,6vw,4.5rem)] leading-tight" style={serif}>
            Laser Hair Removal
          </h1>
          <p className="max-w-[32rem] text-[13px] leading-snug text-white [text-shadow:0_1px_4px_#241b15] sm:text-lg">
            Long Island's Primary Laser Hair Removal Studio
          </p>
          <div className="flex items-center justify-center gap-3 sm:gap-5"><a className="min-w-[110px] text-center rounded-lg sm:min-w-[132px] bg-[#fbf0df] px-4 py-3 text-sm font-bold text-[#35281e] sm:px-6" href={bookingUrl}>Book Now</a></div>
        </div>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-7 px-5 pt-12 sm:px-8 sm:pt-16">
      <div>
        <p className="text-xs font-bold tracking-[0.26em] text-[#8a593d]">MANHASSET · LONG ISLAND</p>
        <h2 className="mt-4 max-w-3xl text-5xl leading-[.98] tracking-[-0.04em] sm:text-7xl" style={serif}>Laser hair removal that feels <em className="font-normal text-[#ae7c50]">personal.</em></h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5b4638]">Personalized laser hair removal using the FDA-cleared Cynosure Elite+ system. Every treatment plan is personalized for your skin type, hair type, goals, and comfort—so you can feel confident from consultation to results.</p>
      </div>
    </section>
    <div className="pb-10"><WhyStrip /></div>
<style>{"#estimate{background:#fbefde;padding:0 5% 55px;color:#35281e;font:16px/1.5 \"Segoe UI\",Arial}#estimate form{margin:auto;max-width:1120px;display:grid;grid-template-columns:2fr 3fr;gap:5%;padding:44px;background:#fffaf5;border:1px solid #ebd3b8;border-radius:24px;align-items:center}\n#estimate h2{font:normal clamp(32px,3.4vw,52px)/1.04 Georgia;letter-spacing:-.04em;margin:12px 0 18px}#estimate em{color:#ad7040}#estimate b{font:700 11px Arial;letter-spacing:2px;color:#94512f}\n#estimate .fields{display:grid;grid-template-columns:1fr 1fr;gap:14px;min-width:0}#estimate label{font-size:14px;font-weight:600;min-width:0}#estimate input,#estimate select{display:block;margin-top:5px;background:white;padding:10px;border:1px solid #dac4af;border-radius:9px;width:100%;min-height:46px;font:normal 16px Arial;color:#39271f}#estimate .wide{grid-column:1/-1}\n#estimate button{border-radius:11px;background:#35281e;color:white;padding:14px;font-weight:bold}#estimate small{font-size:13px;color:#6e5241;font-weight:400}#estimate .fine{text-align:center;line-height:1.35}@media(max-width:800px){#estimate form{display:block;padding:22px 17px}#estimate .fields{margin-top:18px;gap:10px;grid-template-columns:1fr}#estimate{padding:0 14px 32px;font-size:15px}#estimate h2{margin:8px 0 10px}}\n#estimate{scroll-margin-top:155px}#estimate input,#estimate select{scroll-margin:160px 0 100px}@media(max-width:800px){#estimate{scroll-margin-top:110px;padding-bottom:105px}}"}</style>
<section id="estimate" tabIndex={-1} onInput={event => {event.currentTarget.dataset.started="yes";}}><ProtectedLeadForm action="https://api.web3forms.com/submit" method="POST"><input type="hidden" name="access_key" value="a716156d-540b-46e2-b5c5-92fe9efc84c5"/><input type="hidden" name="redirect" value="https://optimumlaserhairremoval.com/thank-you?form=pricing"/><input type="hidden" name="subject" value="Optimum Laser | Homepage pricing inquiry"/><input type="hidden" name="from_name" value="Optimum Laser Website"/><input type="hidden" name="form_source" value="Homepage pricing"/>
<div><b>PERSONALIZED PRICING</b><h2>Interested in <em>laser hair removal?</em></h2><p>Tell us which area you’re considering. We’ll text you pricing and current specials. No obligation to purchase.</p></div>
<div className="fields">
<label>First name<input name="name" required autoComplete="given-name"/></label><label>Mobile number<input type="tel" name="phone" required autoComplete="tel"/></label>
<label className="wide">Email address <small>(optional)</small><input type="email" name="email" autoComplete="email"/></label>
<label>Treatment area<select name="treatment_area" required><option value="">Select an area</option><option>Face</option><option>Underarms</option><option>Arms</option><option>Legs</option><option>Brazilian</option><option>Chest &amp; Abs</option><option>Full Back</option><option>Shoulders</option><option>Neck</option><option>Multiple Areas</option></select></label>
<label>When would you like to start?<select name="start_time" required><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 30 days</option><option>Just researching</option></select></label>
<button type="submit" className="wide">Get My Personalized Pricing →</button>
<small className="wide fine">By submitting, you agree to receive texts from Optimum Laser about your inquiry. Message and data rates may apply. Reply STOP to opt out.</small></div></ProtectedLeadForm></section>


    <section className="bg-[#fffaf5] px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16"><div><p className="text-xs font-bold tracking-[0.25em] text-[#8a593d]">MANHASSET · LONG ISLAND</p><h2 className="mt-4 text-4xl leading-tight sm:text-5xl" style={serif}>Laser Hair Removal in <em className="font-normal text-[#ae7c50]">Manhasset, NY</em></h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5b4638]">Personalized laser hair removal near Great Neck, Roslyn, Port Washington, Garden City, and nearby Nassau County communities. Every plan is tailored to your goals, skin, hair, schedule, and comfort.</p></div><div><p className="text-xs font-bold tracking-[0.25em] text-[#8a593d]">OUR LASER TECHNOLOGY</p><h2 className="mt-4 text-4xl leading-tight sm:text-5xl" style={serif}>Cynosure Elite+ <em className="font-normal text-[#ae7c50]">Dual-Wavelength Laser</em></h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5b4638]">Laser hair removal uses concentrated light to target pigment in the hair. That light converts to heat, damaging the follicle to reduce future hair growth. Because hairs grow in different cycles, a series of treatments is needed.</p><p className="mt-4 max-w-xl text-lg leading-relaxed text-[#5b4638]">We use the FDA-cleared Cynosure Elite+, a professional-grade system that pairs two established laser wavelengths: 755 nm Alexandrite and 1064 nm Nd:YAG. The platform can be used across all six Fitzpatrick skin types. We assess your skin tone and hair type to select the appropriate wavelength and settings for your treatment.</p><p className="mt-4 text-lg leading-relaxed text-[#5b4638]">Cool air flows throughout your session to help keep the skin comfortable as the laser targets the hair follicles.</p></div></div><div className="mx-auto mt-12 max-w-6xl rounded-2xl border border-[#eadbcd] bg-white p-7 sm:p-9"><p className="text-xs font-bold tracking-[0.25em] text-[#8a593d]">POPULAR TREATMENT AREAS</p><div className="mt-5 flex flex-wrap gap-3">{["Face & upper lip", "Underarms", "Bikini & Brazilian", "Legs", "Back & shoulders", "Arms & chest"].map((area) => <span key={area} className="rounded-full bg-[#f5e7d6] px-4 py-2 font-semibold text-[#5b4638]">{area}</span>)}</div></div></section>

    <section className="bg-white pt-16"><div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
      <p className="text-xs font-bold tracking-[0.25em] text-[#8a593d]">WHY OPTIMUM LASER</p>
      <h2 className="mt-4 text-4xl leading-tight sm:text-6xl" style={serif}>Personalized care. <em className="font-normal text-[#ae7c50]">Proven results.</em></h2>
      <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[#5b4638]">We don't treat clients like numbers—we treat them like family. Every visit includes personalized, one-on-one care focused on your goals, comfort, and achieving the best possible results for you.</p>
      <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[#5b4638]">Spend less time shaving and waxing, and more time enjoying smoother skin. Laser hair removal offers long-term hair reduction with a plan tailored to your skin, hair, and goals.</p>
    </div>
      <style dangerouslySetInnerHTML={{__html: `
        .ol-why-strip{margin-top:36px;background:#fbf0df;border-block:1px solid #eadbcd;color:#35281e}
        .ol-why-strip ul{display:grid;grid-template-columns:repeat(4,max-content);justify-content:space-between;align-items:center;gap:18px;margin:0 auto;max-width:1180px;padding:26px 32px;list-style:none}
        .ol-why-strip li{display:flex;align-items:center;gap:11px;font:600 18px/1.35 Aptos,'Segoe UI',sans-serif}
        .ol-why-strip svg{flex:none;width:22px;height:22px;color:#96613d}
        @media(max-width:930px){.ol-why-strip ul{max-width:590px;grid-template-columns:1fr 1fr;padding:22px 24px}.ol-why-strip li{font-size:16px}}
        @media(max-width:639px){
          .ol-why-strip{margin-top:24px}
          .ol-why-strip ul{display:flex;justify-content:flex-start;max-width:none;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding:12px 0;gap:0;scrollbar-color:#cfb398 transparent}
          .ol-why-strip li{flex:0 0 50%;justify-content:center;white-space:nowrap;gap:6px;font:400 clamp(12px,3.55vw,15px)/1.35 Arial,sans-serif}
          .ol-why-strip li:nth-child(odd){scroll-snap-align:start}
          .ol-why-strip svg{width:1.12em;height:1.12em}
          @media(max-width:349px){.ol-why-strip li{font-size:11.5px;gap:4px}}
        }
      `}} />
      <WhyStrip />
    </section>

    <ResultsCarousel />


    <section className="bg-[#f5e7d6] px-5 py-16 sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-center text-xs font-bold tracking-[0.25em] text-[#8a593d]">CLIENT EXPERIENCE</p><h2 className="mt-4 text-center text-4xl sm:text-5xl" style={serif}>What Our Clients <em className="font-normal text-[#ae7c50]">Are Saying</em></h2><p className="mt-4 text-center text-sm text-[#6e5948]">★★★★★ &nbsp; 300+ Google reviews</p><div className="mt-9 grid gap-5 md:grid-cols-3"><figure className="rounded-2xl bg-white p-7"><blockquote className="text-lg leading-relaxed">“My experience at Optimum Laser has been nothing short of the best so far.”</blockquote><figcaption className="mt-6 text-sm font-bold text-[#75472f]">— Sarah Liberow<br/><span className="font-normal text-[#6e5948]">Google review</span></figcaption></figure><figure className="rounded-2xl bg-white p-7"><blockquote className="text-lg leading-relaxed">“I’ve been coming here for laser hair removal on my face since 11/14/25 and I seriously love my results so much.”</blockquote><figcaption className="mt-6 text-sm font-bold text-[#75472f]">— Aayesha Khan<br/><span className="font-normal text-[#6e5948]">Google review</span></figcaption></figure><figure className="rounded-2xl bg-white p-7"><blockquote className="text-lg leading-relaxed">“I had a consultation with Carlee and she was the BEST!!”</blockquote><figcaption className="mt-6 text-sm font-bold text-[#75472f]">— Julia Accardi<br/><span className="font-normal text-[#6e5948]">Google review</span></figcaption></figure></div><div className="mt-8 text-center"><a className="font-bold underline underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=Optimum+Laser+1180+Northern+Blvd+Manhasset+NY" target="_blank" rel="noopener noreferrer">Read reviews on Google →</a></div></div></section>

    <section className="px-5 py-16 sm:px-8"><div className="mx-auto max-w-4xl"><p className="text-center text-xs font-bold tracking-[0.25em] text-[#8a593d]">COMMON QUESTIONS</p><h2 className="mt-4 text-center text-4xl sm:text-5xl" style={serif}>Frequently Asked Questions</h2><div className="mt-8 divide-y divide-[#eadbcd] rounded-2xl border border-[#eadbcd] bg-[#fffdfb] px-6"><details className="py-5"><summary className="cursor-pointer font-bold">Is laser hair removal safe for all skin types?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Yes. We treat all skin types and personalize each treatment plan after discussing your skin, hair, treatment area, and goals during your consultation.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">How many sessions will I need?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">We recommend a minimum of 6 sessions. Some areas may need more based on your hair growth, treatment area, and individual goals.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">When will I see results?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Even after one session, hair can become thinner and grow in slower. Results build over a series of treatments.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">What does treatment feel like?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Most clients describe a quick snapping sensation. We explain what to expect and prioritize your comfort throughout the visit.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">How should I prepare for a session?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Your provider will share clear preparation instructions based on the treatment area and your plan.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">How long does a session take?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Timing depends on the area being treated. Your consultation is the best time to discuss what your appointments will look like.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">Which areas can be treated?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">We can discuss the areas you would like to treat and recommend a plan built around your goals.</p></details><details className="py-5"><summary className="cursor-pointer font-bold">Is laser hair removal permanent?</summary><p className="mt-3 leading-relaxed text-[#5b4638]">Laser hair removal is designed for long-term, permanent hair reduction. Individual results may vary, and maintenance sessions may be recommended.</p></details></div></div></section>

    <style dangerouslySetInnerHTML={{__html: `#ol-footer{background:#35281e;color:#fff9f2;padding:40px 28px 24px;font-family:Aptos,'Segoe UI',sans-serif}#ol-footer *{box-sizing:border-box}#ol-footer .ol-footer-inner{max-width:1160px;margin:auto}#ol-footer .ol-footer-top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-bottom:28px;border-bottom:1px solid #725945}#ol-footer .ol-footer-logo img{display:block;width:165px;height:auto;filter:brightness(0) invert(1)}#ol-footer .ol-footer-book{display:inline-flex;align-items:center;gap:24px;background:#ecd0ad;color:#35281e;padding:16px 22px;border-radius:10px;font-size:15px;font-weight:700}#ol-footer .ol-footer-columns{display:grid;grid-template-columns:1.25fr 1fr 1fr 1.1fr;gap:32px;padding:32px 0}#ol-footer section{min-width:0}#ol-footer h2{font:700 12px/1.4 Aptos,'Segoe UI',sans-serif;text-transform:uppercase;letter-spacing:2px;color:#ecd0ad;margin:0 0 18px}#ol-footer a{color:inherit;text-decoration:none}#ol-footer a:hover{text-decoration:underline;text-underline-offset:4px}#ol-footer a:focus-visible{outline:2px solid #ecd0ad;outline-offset:5px}#ol-footer section a{display:block;font-size:14px;line-height:1.7;color:#eadbcd;margin-bottom:9px}#ol-footer .ol-footer-directions{margin-top:18px;color:#ecd0ad}#ol-footer nav{display:block;position:static;background:none;width:auto}#ol-footer dl{margin:0;font-size:13px;color:#eadbcd}#ol-footer dl div{display:flex;justify-content:space-between;gap:12px;margin-bottom:6px}#ol-footer dd{margin:0;white-space:nowrap}#ol-footer .ol-footer-bottom{display:flex;justify-content:space-between;gap:20px;border-top:1px solid #725945;padding-top:20px;font-size:12px;color:#d8bda4}@media(max-width:850px){#ol-footer .ol-footer-columns{gap:26px;grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){#ol-footer{padding:28px 20px 24px}#ol-footer .ol-footer-top{flex-wrap:wrap;gap:18px}#ol-footer .ol-footer-logo img{width:140px}#ol-footer .ol-footer-book{font-size:13px;padding:13px 15px}#ol-footer .ol-footer-columns{gap:26px 18px}#ol-footer section a{font-size:12px;overflow-wrap:anywhere}#ol-footer h2{font-size:11px;letter-spacing:1px}#ol-footer dl{font-size:11px}#ol-footer dl div{gap:6px}#ol-footer .ol-footer-bottom{flex-wrap:wrap;font-size:11px}}`}} />
    <footer id="ol-footer"><div className="ol-footer-inner"><div className="ol-footer-top"><div className="flex flex-col items-start"><a className="ol-footer-logo" href="/" aria-label="Optimum Laser home"><img alt="Optimum Laser" loading="lazy" width="180" height="70" decoding="async" data-nimg="1" className="h-auto w-36 brightness-0 invert" style={{"color":"transparent"}} src="/images/homepage/Optimum Laser Brown Logo.png" /></a><div style={{display:'flex',alignItems:'center',gap:4}}><a className="inline-flex justify-center min-w-[44px] min-h-[44px] items-center gap-2 text-sm" href="https://www.instagram.com/optimum.laser/" target="_blank" rel="noopener noreferrer" aria-label="Optimum Laser on Instagram (opens in a new tab)"><FaInstagram aria-hidden="true" size={21} /></a><a href="https://wa.me/15166690634" target="_blank" rel="noopener noreferrer" aria-label="Chat with Optimum Laser on WhatsApp (opens in a new tab)" title="WhatsApp" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:44,minHeight:44}}><FaWhatsapp aria-hidden="true" size={23}/></a></div></div><div className="flex flex-col items-center"><a className="ol-footer-book" href="/contact-us">Free Consultation <span aria-hidden="true">→</span></a></div></div><div className="ol-footer-columns"><section><h2>Visit us</h2><a href="https://www.google.com/maps/search/?api=1&amp;query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noopener noreferrer">1180 Northern Blvd, Suite 202<br />Manhasset, NY 11030</a><a className="ol-footer-directions" href="https://www.google.com/maps/search/?api=1&amp;query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noopener noreferrer">Get directions →</a></section><section><h2>Our services</h2><nav aria-label="Footer services"><a href="/services/laser-service">Laser Hair Removal</a><a href="/services/pigmentation-service">Pigmentation Removal</a><a href="/services/vein-removal">Vein Removal</a><a href="/services/facial-service">Facial Services</a></nav></section><section><h2>Contact us</h2><a href="tel:516-495-4908">Call 516-495-4908</a><a href="sms:5166690634">Text 516-669-0634</a><a href="mailto:optimumlaserhairremoval@gmail.com">Email us</a><a href="/about-us">About Optimum</a></section><section><h2>Opening hours</h2><dl><div><dt>Sunday</dt><dd>10am–5pm</dd></div><div><dt>Monday</dt><dd>Closed</dd></div><div><dt>Tue–Wed</dt><dd>9am–6pm</dd></div><div><dt>Thursday</dt><dd>9am–8pm</dd></div><div><dt>Friday</dt><dd>9am–3pm</dd></div><div><dt>Saturday</dt><dd>Closed</dd></div></dl></section></div><div className="ol-footer-bottom"><span>© 2026 Optimum Laser. All rights reserved.</span></div></div></footer>
    <div id="ol-mobile-book" role="navigation" aria-label="Quick links" className="hidden">
      <a href="/" aria-current="page">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V10L12 3L21 10V21H15V14H9V21Z"/></svg>
        Home
      </a>
      <a href="tel:516-495-4908">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3H8L10 8L7.5 10.5Q9 14.5 14 17L16 14L21 16V20Q21 23 14 20Q4 15 3 6Q3 3 5 3Z"/></svg>
        Call
      </a>
      <a href={bookingUrl} className="ol-raised-book">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5H19Q21 5 21 7V20Q21 22 19 22H5Q3 22 3 20V7Q3 5 5 5M7 2V7M17 2V7M3 10H21M8 14H9M12 14H13M16 14H17M8 18H9M12 18H13"/></svg>
        Book
      </a>
      <a href="sms:5166690634" id="ol-mobile-text-inline">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4H20Q22 4 22 7V15Q22 18 19 18H9L3 22V18Q2 17 2 15V7Q2 4 4 4Z M7 10H17M7 14H13"/></svg>
        Text
      </a>
      <a href="/special-offers">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3H12L22 13L13 22L3 12ZM8 7a1 1 0 1 0 .01 0"/></svg>
        Offers
      </a>
    </div>
    <style>{`
      @media(max-width:639px){
        #ol-mobile-book{position:fixed;bottom:0;left:0;right:0;z-index:400;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:#fffaf5;border-top:1px solid #ead9c6;box-shadow:0 -5px 24px #4b291315;padding:0 max(4px,env(safe-area-inset-right)) calc(4px + env(safe-area-inset-bottom)) max(4px,env(safe-area-inset-left))}
        #ol-mobile-book a{margin:0!important;min-width:0;min-height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:600 12px/1.1 Aptos,Segoe UI,sans-serif;color:#695648;text-decoration:none}
        #ol-mobile-book a:first-child{color:#a06835}
        #ol-mobile-book a.ol-raised-book{width:94%;max-width:76px;justify-self:center;color:white;background:#503628;border-radius:16px;transform:translateY(-12px);box-shadow:0 5px 14px #50362842}
        #ol-mobile-book a:active{opacity:.7}
      }
    `}</style><style>{'body:has(#ol-mobile-text-inline) #ol-mobile-text{display:none!important}'}</style></main>;
}
