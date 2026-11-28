
import { useEffect, useState } from "react";
import Logo from "../assets/logo.svg";
import Close from "../assets/Close.svg";
import Menu from "../assets/Menu.svg";
import Button from "./Button";

import "../styles/header.css";
import "../styles/utility.css";

export default function Header() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    useEffect(() => {
        const html = document.querySelector("html");

        if (html) {
            html.style.overflow = showMobileMenu ? "hidden" : "auto";
        }

        return () => {
            if (html) html.style.overflow = "auto";
        };
    }, [showMobileMenu]);

    return (
        <header className="container py-base">
            <nav className="flex items-center justify-between">
                <img src={Logo} alt="Logo The Nail Lounge" width={220} height={80} />

                <div className="desktop-only">
                    <ul className="flex gap-1">
                        <li><a href="#">Início</a></li>
                        <li><a href="#solution">Serviços</a></li>
                        <li><a href="#testimonials">Depoimentos</a></li>
                        <li><a href="#pricing">Valores</a></li>
                        <li><a href="#contact">Contato</a></li>
                    </ul>
                </div>

                <div className="desktop-only">
                    <div className="flex items-center">
                        <Button
                            text="Agendar horário"
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                        />
                    </div>
                </div>

                <div className="mobile-menu">
                    {showMobileMenu ? (
                        <div className="mobile-menu-content">
                            <div className="container flex">
                                <ul>
                                    <li><a href="#" onClick={() => setShowMobileMenu(false)}>Início</a></li>
                                    <li><a href="#solution" onClick={() => setShowMobileMenu(false)}>Serviços</a></li>
                                    <li><a href="#testimonials" onClick={() => setShowMobileMenu(false)}>Depoimentos</a></li>
                                    <li><a href="#pricing" onClick={() => setShowMobileMenu(false)}>Valores</a></li>
                                    <li><a href="#contact" onClick={() => setShowMobileMenu(false)}>Contato</a></li>
                                    <li>
                                        <a
                                            className="reverse-color"
                                            href="#contact"
                                            onClick={() => setShowMobileMenu(false)}
                                        >
                                            Agendar horário
                                        </a>
                                    </li>
                                </ul>

                                <span
                                    onClick={() => setShowMobileMenu(false)}
                                    className="btn-wrapper"
                                >
                                    <img src={Close} alt="Fechar menu" width={24} height={24} />
                                </span>
                            </div>
                        </div>
                    ) : (
                        <span
                            onClick={() => setShowMobileMenu(true)}
                            className="btn-wrapper"
                        >
                            <img src={Menu} alt="Abrir menu" width={24} height={24} />
                        </span>
                    )}
                </div>
            </nav>
        </header>
    );
}
