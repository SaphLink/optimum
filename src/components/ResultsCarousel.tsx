"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import styles from "./ResultsCarousel.module.css";
const results = [
  { title: "Face", before: "client-face-july-before.png", after: "client-face-july-after.jpg", newPair: false },
  { title: "Legs", before: "client-legs-before.png", after: "client-legs-after.png", newPair: false },
  { title: "Underarms", before: "client-underarms-dec-before.jpg", after: "client-underarms-dec-after.jpg", newPair: false },
  { title: "Back", before: "client-back-after.jpg", after: "client-back-before.jpg", newPair: true },
  { title: "Face", before: "1a.jpg", after: "1b.jpg", newPair: false },
  { title: "Bikini", before: "2a.jpg", after: "2b.jpg", newPair: false },
  { title: "Back", before: "3a.jpg", after: "3b.jpg", newPair: false },
];
export default function ResultsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const items = results;
  function go(index: number) {
    const next = Math.max(0, Math.min(items.length - 1, index));
    const container = track.current;
    const card = container?.children[next] as HTMLElement | undefined;
    if (container && card) container.scrollTo({ left: card.offsetLeft - (container.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  return <section id="results" className={styles.section} aria-labelledby="results-title">
    <div className={styles.header}><div><p className={styles.eyebrow}>BEFORE & AFTER</p><h2 id="results-title">See the <em>difference.</em></h2></div>
    </div>
    <div ref={track} className={styles.track} role="region" aria-roledescription="carousel" aria-label="Before and after treatment photos" tabIndex={0} onKeyDown={event => {if(event.key === "ArrowRight" || event.key === "ArrowLeft") {event.preventDefault(); go(active + (event.key === "ArrowRight" ? 1 : -1));}}} onScroll={() => {const el = track.current; if (!el) return; const first = el.children[0] as HTMLElement; const second = el.children[1] as HTMLElement | undefined; const step = second ? second.offsetLeft - first.offsetLeft : 1; setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));}}>
      {items.map((item, index) => <figure className={styles.card} key={item.before} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${items.length}: ${item.title}`}>
        <div className={styles.pair}>{(["before", "after"] as const).map(stage => <div className={styles.photo} key={stage}><img className={item.newPair ? (item[stage] === "client-back-after.jpg" ? styles.screenshot : styles.newBefore) : item[stage] === "client-face-july-after.jpg" ? styles.faceAfter : ""} src={`/images/beforeandafter/${item[stage]}`} alt={`${item.title} ${stage} treatment`} loading={index === 0 ? "eager" : "lazy"}/><span>{stage === "before" ? "Before" : "After"}</span></div>)}</div>

      </figure>)}
    </div>
    <div className={styles.bottom}><div className={styles.controls}><span aria-live="polite">{active + 1} / {items.length}</span><button type="button" aria-label="Previous results" disabled={active === 0} onClick={() => go(active - 1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m14 6-6 6 6 6"/></svg></button><button type="button" aria-label="Next results" disabled={active === items.length - 1} onClick={() => go(active + 1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m10 6 6 6-6 6"/></svg></button></div></div>
    <a className={styles.cta} href={"https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772"}>Book Now</a>
  </section>;
}







