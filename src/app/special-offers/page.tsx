import Image from "next/image";
export const metadata = {title: "Special Offers | Optimum Laser Manhasset"};
const groups = [
  {
    "image": "Optimum-Laser-Sand (1).png",
    "title": "Laser hair removal",
    "areas": [
      [
        [
          "Full Face"
        ],
        150,
        83,
        499
      ],
      [
        [
          "Brazilian"
        ],
        200,
        99,
        599
      ],
      [
        [
          "Full Legs +",
          "Brazilian +",
          "Underarms"
        ],
        466,
        233,
        1399
      ]
    ]
  },
  {
    "image": "ChatGPT Image Dec 22, 2026, 07_44_52 PM.png",
    "title": "Men’s laser hair removal",
    "areas": [
      [
        [
          "Men’s",
          "Full Back"
        ],
        250,
        130,
        799
      ],
      [
        [
          "Men’s",
          "Front Neck"
        ],
        100,
        59,
        350
      ],
      [
        [
          "Men’s",
          "Brazilian"
        ],
        250,
        130,
        799
      ]
    ]
  }
] as const;
const booking = "https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772";
export default function SpecialOffers(){
  return <main id="ol-offers">
    <style>{`
#ol-offers{background:#fbefdf;color:#39291f;padding:206px 4% 115px;text-align:center}
#ol-offers h1{font:normal clamp(36px,5vw,54px) Georgia;margin:0 0 26px;letter-spacing:-1.5px}
#ol-offers em{color:#894f32}
#ol-offers .cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px;max-width:1000px;margin:auto}
#ol-offers section{container-type:inline-size}
#ol-offers figure{position:relative;margin:0;overflow:hidden;border-radius:18px;isolation:isolate;background:#f6dfca}
#ol-offers img{display:block;width:100%;height:auto}
#ol-offers .panel{position:absolute;inset:46% 0 0;text-align:left;background:linear-gradient(90deg,#f6e1cd 0%,#fae6d4 47%,#fae6d4ee 55%,transparent 72%);mask-image:linear-gradient(transparent,black 6%,black);padding:4cqw 0 0 4.5cqw;color:#23160f;font:600 3.6cqw/1.08 'Segoe UI',sans-serif}
#ol-offers .offer-price{display:flex;align-items:center;justify-content:space-between;width:50cqw;border-top:1px solid #80533744;min-height:16cqw}
#ol-offers .price{text-align:right;font:bold 6.1cqw/1 Arial;color:#24160f}
#ol-offers del{display:block;font:normal 3.8cqw/1.2 Arial;color:#754f3b;text-decoration-thickness:.38cqw}
#ol-offers .terms{margin:2cqw 0 0;font:italic 3.55cqw/1.18 Georgia}
#ol-offers .book{display:block;text-decoration:none;margin-top:14px;background:#503628;color:white;padding:15px;border-radius:40px;font:600 18px 'Segoe UI',sans-serif}
#ol-offers .totals{margin:18px 0 0;text-align:left;color:#39291f;font:16px/1.4 'Segoe UI',sans-serif}
#ol-offers .totals h2{font:normal 25px/1.2 Georgia;margin:0 0 8px}
#ol-offers .totals dl{margin:0}#ol-offers .totals dl>div{display:flex;gap:12px;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #ddc5ad}
#ol-offers .totals dd{font-weight:700;margin:0;white-space:nowrap}#ol-offers .totals p{font-size:14px;margin:8px 0 0;color:#694b3e}
#ol-offers .book:hover{background:#774e36}
@media(max-width:1023px){#ol-offers{padding-top:130px}}
@media(max-width:760px){#ol-offers .cards{grid-template-columns:1fr;max-width:490px}#ol-offers h1{margin-bottom:18px}}
    `}</style>
    <h1>Special <em>Offers</em></h1>
    <div className="cards">
      {groups.map(({title,image,areas},i)=><section key={title} id={i ? "mens":"packages"} aria-label={title}>
        <figure>
          <Image unoptimized src={"/images/"+encodeURIComponent(image)} alt={title+" — 50% OFF. Price per session"} width={1122} height={1402} />
          <div className="panel">
            {areas.map(([labels,regular,rate])=><div className="offer-price" key={labels.join(' ')}>
              <div aria-label={labels.join(' ')}>{labels.map(label=><div key={label}>{label}</div>)}</div>
              <div className="price"><del><span className="sr-only">Regular price </span>${regular}</del><span className="sr-only">Offer price </span>${rate}</div>
            </div>)}
            <div className="terms">Approx. rate with 6 sessions</div>
          </div>
        </figure>
        <div className="totals">
          <h2>Six-session package totals</h2>
          <dl>{areas.map(([labels,,,total])=><div key={labels.join(' ')}><dt>{labels.join(' ')}</dt><dd>{'
        <a className="book" href={booking} aria-label={"Book now for "+title+" with DaySmart"}>Book Now &nbsp;→</a>
      </section>)}
    </div>
  </main>;
}
+total.toLocaleString('en-US')}</dd></div>)}</dl>
          <p>Per-session prices above are approximate.</p>
        </div>
        <a className="book" href={booking} aria-label={"Book now for "+title+" with DaySmart"}>Book Now &nbsp;→</a>
      </section>)}
    </div>
  </main>;
}
