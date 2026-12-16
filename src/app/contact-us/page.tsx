  "use client";
import "./contact.css";
import ProtectedLeadForm from "@/components/ProtectedLeadForm";
import { useEffect, useState } from "react";
export default function ContactPage() {
  const [nextUrl, setNextUrl] = useState("https://optimumlaserhairremoval.com/thank-you?form=contact");
  useEffect(() => { setNextUrl(window.location.origin + "/thank-you?form=contact"); }, []);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      "#contact-page .intro > *, #contact-page .formbox > h2, #contact-page .formbox > p, #contact-page fieldset, #contact-page form > details, #contact-page .marketing, #contact-page button[type=submit], #contact-page .direct, #contact-page footer > *"
    ));
    const seen = new WeakSet<Element>();
    const visible = new WeakSet<Element>();
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const wasVisible = visible.has(entry.target);
        const firstObservation = !seen.has(entry.target);
        seen.add(entry.target);
        if (!entry.isIntersecting) {
          visible.delete(entry.target);
          return;
        }
        visible.add(entry.target);
        // Render the first viewport immediately; animate only later scroll entries.
        if (firstObservation || wasVisible || motion.matches || entry.target.contains(document.activeElement)) return;
        animations.get(entry.target)?.cancel();
        // Opacity cannot move an observed element across its own visibility threshold.
        const animation = entry.target.animate([
          { opacity: 0.65 }, { opacity: 1 }
        ], { duration: 350, easing: "ease-out" });
        animations.set(entry.target, animation);
        animation.onfinish = () => animations.delete(entry.target);
      });
    }, { threshold: 0 });
    elements.forEach(element => observer.observe(element));
    const stopMotion = () => {
      if (motion.matches) animations.forEach(animation => animation.cancel());
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      motion.removeEventListener("change", stopMotion);
    };
  }, []);
  return <main id="contact-page"><div className="layout"><section className="intro">
    <p className="eyebrow">OPTIMUM LASER · MANHASSET</p><h1>Your free <em>consultation.</em></h1>
  </section><section className="formbox" aria-label="Consultation request form"><p className="small">* Required fields</p>
  <ProtectedLeadForm action="https://api.web3forms.com/submit" method="POST" onSubmit={event => {
    const phone = event.currentTarget.elements.namedItem("phone") as HTMLInputElement;
    const digits = phone.value.replace(/[^0-9]/g, "");
    if (digits.length < 10 || digits.length > 15) { event.preventDefault(); phone.setCustomValidity("Please enter a valid mobile number, including area code."); phone.reportValidity(); }
  }}>
    <input type="hidden" name="access_key" value="a716156d-540b-46e2-b5c5-92fe9efc84c5"/><input type="hidden" name="redirect" value={nextUrl}/><input type="hidden" name="from_name" value="Optimum Laser Website"/><input type="hidden" name="subject" value="New Optimum Laser lead — contact"/><input type="hidden" name="form_source" value="Contact Us page"/><input type="hidden" name="form_name" value="contact"/>
    <input type="text" name="_honey" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{display:"none"}}/>
    <label htmlFor="contact-name">Full name *</label><input id="contact-name" name="name" autoComplete="name" placeholder="Full name" required pattern=".*\S.*" maxLength={160}/>
    <label htmlFor="contact-email">Email address *</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/>
    <label htmlFor="contact-phone">Mobile number *</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(516) 555-0123" required maxLength={25} onInput={event => event.currentTarget.setCustomValidity("")}/>
    <fieldset><legend>How would you prefer we contact you?</legend><div className="choices">{["Text","Call","Email"].map(method => <label key={method}><input type="radio" name="preferred_contact" value={method} defaultChecked={method === "Text"}/><span>{method} me</span></label>)}</div></fieldset>
    <details><summary>Add a service or question (optional)</summary><label htmlFor="contact-service">I’m interested in</label><select id="contact-service" name="service"><option value="">Choose a service</option><option>Laser hair removal</option><option>Pigmentation removal</option><option>Vein removal</option><option>Facial services</option><option>Not sure yet</option></select><label htmlFor="contact-message">Your question</label><textarea id="contact-message" name="message" rows={3} maxLength={1500}/></details>
    <label className="marketing"><input type="checkbox" name="email_marketing_consent" value="Yes — email offers and updates requested"/><span>Email me special offers and updates from Optimum Laser. (Optional)</span></label>
    <button type="submit">Request my free consultation →</button><p className="small">Our team will contact you during business hours. No appointment is booked yet.</p><p className="small">By submitting, you’re asking Optimum Laser to contact you about this inquiry.</p>
  </ProtectedLeadForm></section></div>
  <footer><div><strong>Visit Optimum Laser</strong><p>1180 Northern Blvd, Suite 202<br/>Manhasset, NY 11030</p></div><a href="https://www.google.com/maps/search/?api=1&query=1180+Northern+Blvd+Suite+202+Manhasset+NY+11030" target="_blank" rel="noreferrer">Get directions ↗</a><details><summary>Opening hours</summary><p>Sunday 10am–5pm<br/>Tuesday–Wednesday 9am–6pm<br/>Thursday 9am–8pm<br/>Friday 9am–3pm<br/>Monday &amp; Saturday closed</p></details></footer>
  </main>;
}


