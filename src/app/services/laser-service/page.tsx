"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const bookingUrl = "https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772";
const results = [
  { title: "Face", before: "client-face-july-before.png", after: "client-face-july-after.jpg", newPair: false },
  { title: "Legs", before: "client-legs-before.png", after: "client-legs-after.png", newPair: false },
  { title: "Underarms", before: "client-underarms-dec-before.jpg", after: "client-underarms-dec-after.jpg", newPair: false },
  { title: "Back", before: "client-back-after.jpg", after: "client-back-before.jpg", newPair: true },
  { title: "Face", before: "1a.jpg", after: "1b.jpg", newPair: false },
  { title: "Bikini", before: "2a.jpg", after: "2b.jpg", newPair: false },
  { title: "Back", before: "3a.jpg", after: "3b.jpg", newPair: false },
  { title: "Laser treatment", before: "4a.jpg", after: "4b.jpg", newPair: false },
];

function Gallery() {
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 721px)");
    const resize = () => setWide(desktop.matches);
    resize();
    desktop.addEventListener("change", resize);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => desktop.removeEventListener("change", resize);
  }, []);
  const step = wide ? 2 : 1;
  const start = index - index % step;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + step) % results.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, step]);
  return <section className="lr-gallery">
    <div className="lr-over">REAL RESULTS</div>
    <h2>Before &amp; After</h2>
    <button type="button" className="lr-track" aria-label={playing ? "Pause results slideshow" : "Play results slideshow"}
      onClick={() => setPlaying(!playing)}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          setIndex(i => (i + results.length + (e.key === "ArrowRight" ? step : -step)) % results.length);
        }
      }}>
      {results.map((item, i) =>
        <span className="lr-pair" key={item.before} aria-hidden={i < start || i >= start + step}>
          {(["before","after"] as const).map(stage =>
            <span key={stage}>
              <img src={"/images/beforeandafter/" + item[stage]} alt={item.title + " " + stage + " treatment"} />
              <b>{stage === "before" ? "Before" : "After"}</b>
            </span>)}
        </span>)}
    </button>
  </section>;
}

export default function LaserService() {
  return <main className="lr-page">
    <style dangerouslySetInnerHTML={{__html: `
body:has(.lr-page) #widget-floatingEstimator-mount:not(:empty),
          body:has(.lr-page) #floatingEstimator { display: flex; justify-content: flex-end; padding: 12px 16px; }
          body:has(.lr-page):has(#widget-floatingEstimator-mount:not(:empty)) #floatingEstimator { display: none; }
          body:has(.lr-page) #widget-floatingEstimator-mount [class*="floatingEstimator-floatingContainer"],
          body:has(.lr-page) #floatingEstimator > a { position: relative !important; inset: auto !important; }
          @media (max-width: 639px) {
            body:has(.lr-page) #widget-floatingEstimator-mount:not(:empty),
            body:has(.lr-page) #floatingEstimator { padding-bottom: calc(88px + env(safe-area-inset-bottom)); }
          }
          
.lr-page{background:#fbf0df;color:#35281e;padding-top:206px;font-family:Aptos,"Segoe UI",sans-serif}
.lr-page .lr-hero{width:95%;max-width:1300px;margin:auto;position:relative;isolation:isolate;overflow:hidden;border-radius:24px;background:linear-gradient(115deg,#e4cdb6,#ffe7d0);min-height:clamp(470px,43vw,620px);padding:clamp(28px,5vw,72px);display:flex;flex-direction:column;align-items:flex-start;justify-content:center;color:white}
.lr-hero:before,.lr-hero:after{content:"";position:absolute;inset:0;z-index:-1}
.lr-hero:before{background:url("/images/Optimum-Laser-Sand%20(1).png") right top/auto 100% no-repeat;height:clamp(639px,58.48vw,843px);mask-image:linear-gradient(to left,black clamp(228px,21vw,303px),transparent clamp(236px,21.6vw,311px))}
.lr-hero:after{background:linear-gradient(90deg,#35281ee6,#35281ea8 42%,transparent 77%)}
.lr-page .lr-hero small{background:#fbf0df;color:#70432b;padding:8px 16px;font:bold 11px Aptos,sans-serif;letter-spacing:1.3px;border-radius:22px}
.lr-page .lr-hero h1,.lr-page .lr-section h2,.lr-page .lr-gallery h2{font:400 clamp(36px,3.85vw,60px)/1.08 Georgia,serif;letter-spacing:-.04em;margin:18px 0;color:inherit}
.lr-page .lr-hero p{font-size:19px;line-height:1.6;max-width:min(520px,62%);margin:0 0 22px}
.lr-page .lr-btn{display:inline-block;text-align:center;padding:16px 25px;border-radius:12px;background:#35281e;color:white;font-size:16px;font-weight:700;line-height:1.35;text-decoration:none;max-width:100%}
.lr-page .lr-hero .lr-btn{background:#fbf0df;color:#35281e}
.lr-rating{font-size:17px;margin-top:22px}.lr-rating b{color:#ffe4b5}
.lr-gallery{text-align:center;padding:55px 0}
.lr-over{font-size:11px;color:#8a593d;font-weight:bold;letter-spacing:.22em}
.lr-page .lr-track,.lr-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.lr-page .lr-track{margin:30px auto 0;width:90%;max-width:850px;cursor:pointer;padding:0;border:0;background:none}
.lr-pair{grid-area:1/1;opacity:1;z-index:2;transition:opacity 1.2s ease-in-out;gap:3px;overflow:hidden;border-radius:16px}
.lr-pair[aria-hidden="true"]{opacity:0;z-index:1;transition-delay:1.2s;transition-duration:0s;pointer-events:none}
@media(min-width:721px){.lr-pair:nth-child(even){grid-column:2}}
@media(prefers-reduced-motion:reduce){.lr-pair,.lr-pair[aria-hidden="true"]{transition:none}}
.lr-pair>span{position:relative;aspect-ratio:3/4;overflow:hidden}
.lr-page .lr-pair img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.lr-page .lr-pair img[src$="client-face-july-after.jpg"]{object-position:50% 34%}
.lr-page .lr-pair img[src$="client-back-after.jpg"]{height:162.5%;top:-31.25%;object-fit:fill}
.lr-pair b{position:absolute;top:10px;left:10px;padding:5px 8px;font-size:11px;letter-spacing:1px;text-transform:uppercase;background:#fffaf5ed;border-radius:4px;color:#35281e}
.lr-section{padding:60px 6%;background:#fffaf5;border-top:1px solid #e1cbb2}
.lr-split{max-width:1152px;margin:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6%}
.lr-page .lr-section p{margin:12px 0 18px;line-height:1.65;font-size:17px;color:#5b4638}
.lr-page .lr-section em{color:#a16d42}
.lr-page .lr-section em{overflow-wrap:anywhere}.lr-links{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.lr-page .lr-link{color:#70432b;text-decoration:underline;text-underline-offset:4px;font-weight:bold}
.lr-section details{border-bottom:1px solid #dec9b7}
.lr-section summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;font-size:17px;font-weight:600;padding:16px 0}
.lr-section summary:after{content:"+"}.lr-section details[open] summary:after{content:"−"}
.lr-bottom{text-align:center;margin-top:36px}
@media(max-width:1023px){.lr-page{padding-top:122px}}
@media(max-width:800px){
.lr-page .lr-hero{min-height:530px;padding:22px;justify-content:flex-end}
.lr-hero:before{height:610px;mask-image:linear-gradient(to left,black 218px,transparent 224px)}
.lr-hero:after{background:linear-gradient(0deg,#251b13fa,#35281ebd 45%,transparent 85%)}
.lr-page .lr-hero p{max-width:100%;font-size:16px;line-height:1.45}
.lr-page .lr-hero h1{font-size:clamp(27px,8.6vw,40px);margin:15px 0}
.lr-page .lr-hero small{font-size:10px;letter-spacing:1px}
.lr-rating{font-size:14px;margin-top:18px}
.lr-split{grid-template-columns:1fr;gap:8px}.lr-section{padding:38px 6%}
.lr-page .lr-section p{font-size:16px}.lr-page .lr-btn{padding:15px 18px}
}
@media(max-width:720px){.lr-page .lr-track{grid-template-columns:1fr}}
@media(max-width:639px){.lr-page{padding-bottom:calc(78px + env(safe-area-inset-bottom))}}
`}} />
    <section className="lr-hero">
      <small>FDA CLEARED · CYNOSURE ELITE+</small>
      <h1>Laser Hair Removal</h1>
      <p>Stop spending time on temporary fixes like shaving and waxing. Laser hair removal can help reduce ingrown hairs and razor bumps for smoother skin that lasts.</p>
      <a className="lr-btn" href={bookingUrl}>Book Free Consultation　→</a>
      <div className="lr-rating"><b>★ 4.9 stars</b>　·　300+ Google reviews</div>
    </section>
    <Gallery />
    <section className="lr-section"><div className="lr-split">
      <div><div className="lr-over">OPTIMUM LASER · MANHASSET</div>
        <h2>How Our <em>Laser Works</em></h2>
        <p>For over 15 years, we’ve specialized in laser hair removal for women and men. Our FDA-cleared, medical-grade Cynosure Elite+ targets pigment in the hair follicle for permanent hair reduction. You may notice less regrowth after your first session.</p>
        <p>For years, we’ve helped many clients with PCOS reduce stubborn hair growth, especially on the chin and upper lip. Hormonal hair growth can take more sessions, so we adjust your treatment plan as we see how your hair responds.</p>
        <p>Most visits take 5 minutes to an hour, depending on the area.</p>
      </div>
      <div>
        <p>We personalize treatments for all skin types. We choose between Alexandrite (755 nm) and Nd:YAG (1064 nm) based on your skin tone, hair color and thickness. We adjust the settings for each area and use cooling to keep you comfortable.</p>
        <p>We treat all areas of the body suitable for laser hair removal, including the upper lip, face, underarms, arms, bikini line, Brazilian, chest, back and legs.</p>
        <p>Not sure if you’re a candidate for laser hair removal? <a className="lr-link" href={bookingUrl}>Book a free assessment now.</a> No obligation to purchase.</p>
        <div className="lr-links"><a className="lr-btn" href={bookingUrl}>Book Now</a><a className="lr-link" href="/special-offers">View Package Prices</a></div>
      </div>
    </div></section>
    <section className="lr-section"><div className="lr-split">
      <div><div className="lr-over">FAQS</div><h2>Frequently asked <em>questions.</em></h2></div>
      <div><details><summary>How do I prepare for my laser treatment?</summary><p>Shave the night before. Avoid waxing or plucking, and arrive with clean skin free of makeup, lotions and oils. Tell us about any medications or prescription creams before your visit.</p></details>
        <details><summary>What happens at my first appointment?</summary><p>We’ll ask what you’d like to treat and how you usually remove the hair. If you’re here for a consultation, we can do a small patch test and talk through pricing before you decide. During a laser treatment, you’ll wear protective eyewear.</p></details>
        <details><summary>How many treatments will I need?</summary><p> We usually suggest 6 to 8 treatments, often 4 to 6 weeks apart. Hair grows in cycles, so each visit gives us a chance to treat a different group of actively growing hairs. The area, hair thickness and how quickly it grows back help us decide when to see you again.</p></details>
        <details><summary>How painful are the treatments?</summary><p> Some clients barely feel it. Others notice a quick sting with each pulse. We use cooling throughout your treatment with our Cynosure Elite+. If a spot feels particularly sensitive, let us know.</p></details>
        <details><summary>Why do I still see stubble after laser?</summary><p>Treated hairs can take a few weeks to shed. As they work their way out, they can look like new growth. If you’re unsure what you’re seeing, show us at your next visit.</p></details>
        <details><summary>Will I need touch-ups?</summary><p>Some people notice a few hairs returning over time. If that happens, we can look at what’s growing back and help you decide whether a touch-up makes sense.</p></details>
        <details><summary>Is laser right for my hair color?</summary><p>Laser targets pigment. Blonde, red, gray or white hair may not respond well. We can assess your hair and skin and discuss your options at a free visit.</p></details>
        <details><summary>How should I care for my skin after treatment?</summary><p>Protect the treated area from direct sun and use sunscreen. Avoid intense exercise and irritating products for at least a day. Mild redness or small bumps can occur. Contact us if you have concerns.</p></details></div>
    </div>
    <div className="lr-bottom"><a className="lr-btn" href={bookingUrl}>Ready to Put Down the Razor?</a></div></section>
    <style dangerouslySetInnerHTML={{__html: `#ol-footer{background:#35281e;color:#fff9f2;padding:40px 28px 24px;font-family:Aptos,'Segoe UI',sans-serif}#ol-footer *{box-sizing:border-box}#ol-footer .ol-footer-inner{max-width:1160px;margin:auto}#ol-footer .ol-footer-top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-bottom:28px;border-bottom:1px solid #725945}#ol-footer .ol-footer-logo img{display:block;width:165px;height:auto;filter:brightness(0) invert(1)}#ol-footer .ol-footer-book{display:inline-flex;align-items:center;gap:24px;background:#ecd0ad;color:#35281e;padding:16px 22px;border-radius:10px;font-size:15px;font-weight:700}#ol-footer .ol-footer-columns{display:grid;grid-template-columns:1.25fr 1fr 1fr 1.1fr;gap:32px;padding:32px 0}#ol-footer section{min-width:0}#ol-footer h2{font:700 12px/1.4 Aptos,'Segoe UI',sans-serif;text-transform:uppercase;letter-spacing:2px;color:#ecd0ad;margin:0 0 18px}#ol-footer a{color:inherit;text-decoration:none}#ol-footer a:hover{text-decoration:underline;text-underline-offset:4px}#ol-footer a:focus-visible{outline:2px solid #ecd0ad;outline-offset:5px}#ol-footer section a{display:block;font-size:14px;line-height:1.7;color:#eadbcd;margin-bottom:9px}#ol-footer .ol-footer-directions{margin-top:18px;color:#ecd0ad}#ol-footer nav{display:block;position:static;background:none;width:auto}#ol-footer dl{margin:0;font-size:13px;color:#eadbcd}#ol-footer dl div{display:flex;justify-content:space-between;gap:12px;margin-bottom:6px}#ol-footer dd{margin:0;white-space:nowrap}#ol-footer .ol-footer-bottom{display:flex;justify-content:space-between;gap:20px;border-top:1px solid #725945;padding-top:20px;font-size:12px;color:#d8bda4}@media(max-width:850px){#ol-footer .ol-footer-columns{gap:26px;grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){#ol-footer{padding:28px 20px 24px}#ol-footer .ol-footer-top{flex-wrap:wrap;gap:18px}#ol-footer .ol-footer-logo img{width:140px}#ol-footer .ol-footer-book{font-size:13px;padding:13px 15px}#ol-footer .ol-footer-columns{gap:26px 18px}#ol-footer section a{font-size:12px;overflow-wrap:anywhere}#ol-footer h2{font-size:11px;letter-spacing:1px}#ol-footer dl{font-size:11px}#ol-footer dl div{gap:6px}#ol-footer .ol-footer-bottom{flex-wrap:wrap;font-size:11px}}`}} />
    <footer id="ol-footer"><div className="ol-footer-inner"><div className="ol-footer-top"><div className="flex flex-col items-start"><a className="ol-footer-logo" href="/" aria-label="Optimum Laser home"><img alt="Optimum Laser" loading="lazy" width="180" height="70" decoding="async" data-nimg="1" className="h-auto w-36 brightness-0 invert" style={{"color":"transparent"}} src="/images/homepage/Optimum Laser Brown Logo.png" /></a><div style={{display:'flex',alignItems:'center',gap:4}}><a className="inline-flex justify-center min-w-[44px] min-h-[44px] items-center gap-2 text-sm" href="https://www.instagram.com/optimum.laser/" target="_blank" rel="noopener noreferrer" aria-label="Optimum Laser on Instagram (opens in a new tab)"><FaInstagram aria-hidden="true" size={21} /></a><a href="https://wa.me/15166690634" target="_blank" rel="noopener noreferrer" aria-label="Chat with Optimum Laser on WhatsApp (opens in a new tab)" title="WhatsApp" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:44,minHeight:44}}><FaWhatsapp aria-hidden="true" size={23}/></a></div></div><div className="flex flex-col items-center"><a className="ol-footer-book" href="/contact-us">Free Consultation <span aria-hidden="true">→</span></a></div></div><div className="ol-footer-columns"><section><h2>Visit us</h2><a href="https://www.google.com/maps/search/?api=1&amp;query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noopener noreferrer">1180 Northern Blvd, Suite 202<br />Manhasset, NY 11030</a><a className="ol-footer-directions" href="https://www.google.com/maps/search/?api=1&amp;query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noopener noreferrer">Get directions →</a></section><section><h2>Our services</h2><nav aria-label="Footer services"><a href="/services/laser-service">Laser Hair Removal</a><a href="/services/pigmentation-service">Pigmentation Removal</a><a href="/services/vein-removal">Vein Removal</a><a href="/services/facial-service">Facial Services</a></nav></section><section><h2>Contact us</h2><a href="tel:516-495-4908">Call 516-495-4908</a><a href="sms:5166690634">Text 516-669-0634</a><a href="mailto:optimumlaserhairremoval@gmail.com">Email us</a><a href="/about-us">About Optimum</a></section><section><h2>Opening hours</h2><dl><div><dt>Sunday</dt><dd>10am–5pm</dd></div><div><dt>Monday</dt><dd>Closed</dd></div><div><dt>Tue–Wed</dt><dd>9am–6pm</dd></div><div><dt>Thursday</dt><dd>9am–8pm</dd></div><div><dt>Friday</dt><dd>9am–3pm</dd></div><div><dt>Saturday</dt><dd>Closed</dd></div></dl></section></div><div className="ol-footer-bottom"><span>© 2026 Optimum Laser. All rights reserved.</span></div></div></footer><div id="ol-mobile-book" className="fixed inset-x-0 bottom-0 z-[400] grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2 bg-[#fbf0df] px-3 pt-2 pb-[calc(12px+env(safe-area-inset-bottom))] sm:hidden">
      <a className="grid min-h-[48px] place-items-center rounded-xl bg-[#35281e] px-2 text-center text-[13px] font-bold text-white" href={bookingUrl}>Book Now</a>
      <a className="grid min-h-[48px] min-w-[48px] place-items-center rounded-xl bg-[#ecd0ad] px-3 text-[13px] font-bold" href="tel:516-495-4908">Call</a>
      <a id="ol-mobile-text-inline" className="grid min-h-[48px] min-w-[48px] !mr-0 place-items-center rounded-xl bg-[#ecd0ad] px-3 text-[13px] font-bold" href="sms:5166690634">Text</a>
    </div>
    <style>{'body:has(#ol-mobile-text-inline) #ol-mobile-text{display:none!important}'}</style></main>;
}
