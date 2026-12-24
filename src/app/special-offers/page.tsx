import Image from "next/image";
export const metadata = {title: "Special Offers | Optimum Laser Manhasset"};
const groups = [
  {
    "image": "Optimum-Laser-Sand (1).png",
    "title": "Laser hair removal",
    "areas": [
      [
        "Full face",
        83
      ],
      [
        "Brazilian",
        99
      ],
      [
        "Full legs + Brazilian + underarms",
        233
      ]
    ]
  },
  {
    "image": "ChatGPT Image Dec 22, 2026, 07_44_52 PM.png",
    "title": "Men’s laser hair removal",
    "areas": [
      [
        "Men’s full back",
        130
      ],
      [
        "Men’s front neck",
        59
      ],
      [
        "Men’s Brazilian",
        130
      ]
    ]
  }
] as const;
const booking = "https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772";
export default function SpecialOffers(){
  return <main id="ol-offers">
    <style>{`
#ol-offers{background:#fbefdf;color:#39291f;padding:210px 5% 120px;text-align:center;font:17px/1.5 'Segoe UI',sans-serif;overflow-wrap:anywhere}
#ol-offers :is(h1,h2,h3){font:normal 28px/1.15 Georgia,serif;margin:0 0 12px}
#ol-offers h1{font-size:clamp(40px,5vw,64px)}#ol-offers em,#ol-offers strong{color:#894f32}
#ol-offers .offer-row{display:grid;grid-template-columns:42% minmax(0,1fr);gap:5%;align-items:center;max-width:1060px;margin:44px auto;text-align:left;border-top:1px solid #d7bfaa;padding-top:36px;scroll-margin-top:170px}
#ol-offers img{width:100%;height:auto;border-radius:20px}#ol-offers h2{font-size:34px}#ol-offers h3{font-size:23px;margin-bottom:6px}
#ol-offers article{border-top:1px solid #decbb9;padding:18px 0}#ol-offers a{text-decoration:underline;text-underline-offset:4px}#ol-offers .book{display:inline-block;background:#503628;color:white;border-radius:30px;padding:11px 28px;text-decoration:none;font-weight:600;margin-top:12px}#ol-offers .book:hover{background:#794b33}#ol-offers p{margin:5px 0}#ol-offers .terms{font-size:15px}
@media(max-width:1023px){#ol-offers{padding-top:130px}}@media(max-width:760px){#ol-offers .offer-row{display:block;margin:26px auto;padding-top:26px;max-width:490px}#ol-offers img{margin-bottom:24px}#ol-offers .book{width:100%;text-align:center}#ol-offers h2{font-size:29px}}
    `}</style>
    <h1>Special <em>Offers</em></h1>
    <p><strong>50% off laser hair removal</strong> when you purchase a six-session package.</p>
    <p className="terms"><a href="https://pay.withcherry.com/optimum-laser-ny">Financing through Cherry</a> is available, subject to approval.</p>
    <p><a href="#packages">View packages</a> · <a href="#mens">Men’s packages</a></p>
    {groups.map(({title,image,areas},i)=><section key={title} id={i ? "mens":"packages"} className="offer-row">
      <Image unoptimized src={"/images/"+encodeURIComponent(image)} alt={title+" promotion"} width={1122} height={1402} sizes="(max-width:760px) 90vw, 450px" />
      <div><h2>{title}</h2>
        {areas.map(([area,rate])=><article key={area}>
          <h3>{area}</h3>
          <p><strong>${rate} per session</strong> · 6 sessions required</p>
          <a className="book" href={booking} aria-label={"Book now for "+area+" with DaySmart"}>Book now →</a>
        </article>)}
      </div>
    </section>)}
    <a href="/contact-us">Request a free consultation</a>
  </main>;
}
