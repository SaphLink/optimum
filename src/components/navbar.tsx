"use client";
import { useEffect } from "react";
import Link from "next/link";
import styles from "../styles/navbar.module.css";
import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { GoTriangleDown } from "react-icons/go";

import { usePathname } from 'next/navigation';

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	const handleScroll = () => {
		const threshold = 10;
		if (window.scrollY > threshold) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};

	useEffect(() => {
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	});

	const isActive = (path: string) => {
		if (path === '/') {
			return pathname === path;
		}
		return pathname?.startsWith(path);
	};

	return (
		<>
			<nav
				className="z-[100] fixed w-full top-0 left-0"
				style={{
					boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
					borderBottomLeftRadius: 40,
					borderBottomRightRadius: 40,
					background: "linear-gradient(to right, #fbebd5, #f7ecde)",
				}}
			>
				<div className="w-[calc(100%-6rem)] mx-auto flex items-center justify-center relative">
					<div className="flex justify-center items-center flex-grow">
						<a href={"/"} className={"flex items-center"}>
							<img
								className={`object-contain duration-300 ${
									scrolled ? "h-[72px]" : "lg:h-[110px] h-[90px] sm:h-[90px]"
								}  w-32 sm:w-48 lg:w-56 lg:w-72`}
								src="/images/homepage/Optimum Laser Brown Logo.png"
								alt={"navbar logo"}
							/>
						</a>
					</div>

					<button type="button" aria-label="Toggle navigation menu" aria-expanded={menuOpen}
						className="lg:hidden absolute right-0 flex flex-col gap-[7px] items-center justify-center cursor-pointer"
						onClick={() => setMenuOpen((prev) => !prev)}
					>
						<div
							className={`h-[1px] duration-200 w-[20px] rounded-[2px] bg-black ${
								menuOpen ? "rotate-[45deg] translate-y-[8px]" : ""
							}`}
						></div>
						<div
							className={`h-[1px] duration-200 w-[20px] rounded-[2px] bg-black ${
								menuOpen ? "opacity-0" : ""
							}`}
						></div>
						<div
							className={`h-[1px] duration-200 w-[20px] rounded-[2px] bg-black ${
								menuOpen ? "rotate-[-45deg] translate-y-[-8px]" : ""
							}`}
						></div>
					</button>

				</div>
<div					className={`w-full overflow-hidden lg:overflow-visible grid lg:flex ${pathname === '/about-us' ? 'mb-0 lg:mb-[1rem]' : 'mb-[1rem]'}`}
					style={{
						gridTemplateRows: menuOpen ? "1fr" : "0fr",
						transition: "0.2s",
					}}
				>
					<style>{`@media(min-width:1024px) and (max-width:1350px){#ol-menu>li>a,#ol-menu>li>div{font-size:12px!important;letter-spacing:.4px!important;white-space:nowrap}}@media(max-width:1023px){#ol-menu{gap:18px;max-height:calc(100dvh - 105px);overflow-y:auto}#ol-menu[data-expanded=true]{padding-bottom:50px}}`}</style><ul data-expanded={menuOpen} id="ol-menu"
						className={`items-center min-h-0 flex-1 justify-start lg:justify-evenly duration-200 flex lg:p-0  flex-col lg:flex-row gap-[2rem] ${
							menuOpen ? "min-h-0" : ""
						} lg:gap-0  lg:mt-0 ${styles.navbarItems}`}
					>
						<li>
							<a
								href="tel:516-495-4908"
								className={styles.myLink} title="516-495-4908" aria-label="Call Us Now at 516-495-4908"
								style={{
									display: "flex",
									gap: "1rem",
									alignItems: "center",
								}}
							>
								<FaPhoneAlt aria-hidden="true" size={19} /> CALL US NOW
							</a>
						</li>
						<li>
							<a href={"/"} className={`${styles.myLink} ${isActive('/') ? 'font-[900]' : ''}`}>
								HOME
							</a>
						</li>
						<li className="relative">
							<div
								onMouseEnter={() => {
									setIsOpen(true);
								}}
								onMouseLeave={() => {
									setIsOpen(false);
								}}
								onClick={() => setIsOpen(!isOpen)}
								className={`cursor-pointer ${styles.myLink} ${isActive('/services') ? 'font-[900]' : ''}`}
							>
								<div className="flex items-center justify-center gap-[10px]">
									SERVICES{" "}
									<GoTriangleDown
										size={20}
										className={`inline-block ${
											isOpen ? "rotate-[180deg]" : ""
										}`}
									/>
								</div>
                                <div
                                    onMouseEnter={() => setIsOpen(true)}
                                    onMouseLeave={() => setIsOpen(false)}
                                    className={`menu-dropdown grid ${
                                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    } lg:absolute lg:top-[100%] lg:left-[50%] lg:translate-x-[-50%] w-full lg:min-w-[400px] z-[2000] lg:shadow-[0px_4px_32px_rgba(0,0,0,0.1)]  rounded-[10px] lg:${
                                        isOpen ? "translate-y-[0px]" : "translate-y-[10px]"
                                    }`}
                                    style={{
                                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                                        overflow: isOpen ? "visible" : "hidden",
                                        transition: "0.2s",
                                        pointerEvents: isOpen ? 'auto' : 'none',
                                        visibility: isOpen ? 'visible' : 'hidden',
                                        opacity: isOpen ? 1 : 0
                                    }}
                                >
									<ul
										className={`min-h-0 duration-100 flex flex-col justify-start items-center`}
										style={{
											background:
												"linear-gradient(to right, rgb(251, 235, 213), rgb(247, 236, 222))",
											font: "inherit", letterSpacing: "inherit", textTransform: "uppercase", whiteSpace: "normal",
										}}
									>
										<Link
											onClick={() => {
												setMenuOpen(false);
											}}
											className={`w-full hover:bg-[rgba(0,0,0,0.02)] text-center py-[0.5rem] mb-[0.5rem] mt-[1rem] hover:unset duration-200 ${isActive('/services/laser-service') ? 'font-[900]' : ''}`}
											href="/services/laser-service"
										>
											Laser Hair Removal
										</Link>

										<Link
											onClick={() => {
												setMenuOpen(false);
											}}
											className={`w-full hover:bg-[rgba(0,0,0,0.02)] text-center py-[0.5rem] mb-[0.5rem] hover:unset duration-200 ${isActive('/services/pigmentation-service') ? 'font-[900]' : ''}`}
											href="/services/pigmentation-service"
										>
											Pigmentation Removal
										</Link>
										<Link
											onClick={() => {
												setMenuOpen(false);
											}}
											className={`w-full hover:bg-[rgba(0,0,0,0.02)] text-center py-[0.5rem] mb-[1rem] hover:unset duration-200 ${isActive('/services/vein-removal') ? 'font-[900]' : ''}`}
											href="/services/vein-removal"
										>
											Vein Removal
										</Link>
										<Link
											onClick={() => {
												setMenuOpen(false);
											}}
											className={`w-full hover:bg-[rgba(0,0,0,0.02)] text-center py-[0.5rem] mb-[0.5rem] hover:unset duration-200 ${isActive('/services/facial-service') ? 'font-[900]' : ''}`}
											href="/services/facial-service"
										>
											Facial Services
										</Link>
									</ul>
								</div>
							</div>
						</li>
						<li>
							<a href="/special-offers" className={styles.myLink} aria-current={isActive('/special-offers') ? 'page' : undefined} onClick={()=>setMenuOpen(false)} style={{color:'#8a502f',fontWeight:800}}>SPECIAL OFFERS</a>
            </li>
            <li>
              <a href={"/about-us"} className={`${styles.myLink} ${isActive('/about-us') ? 'font-[900]' : ''}`}>
								ABOUT
							</a>
						</li>
						<li>
							<a href="/payment-options" onClick={() => setMenuOpen(false)} aria-current={isActive("/payment-options") ? "page" : undefined} className={`${styles.myLink} ${styles.paymentLink}`} style={{ color: "#7a6f9b" }}>PAYMENT OPTIONS</a>
						</li>
						<li>
							<a href={"/contact-us"} className={`${styles.myLink} ${isActive('/contact-us') ? 'font-[900]' : ''}`}>
								CONTACT
							</a>
						</li>
					<li><a href={"https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772"} className={styles.myLink} style={{background:'#503628',color:'white',borderRadius:32,padding:'12px 16px',display:'inline-block'}}>BOOK NOW</a></li>
          </ul>
        </div>
      </nav>
		</>
	);
}
