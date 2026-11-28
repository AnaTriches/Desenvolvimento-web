
import "./styles/utility.css";
import "./styles/testimonials.css";
import "./styles/hero.css";
import "./styles/solution.css";
import "./styles/pricing.css";
import "./styles/contact.css";

import Header from "./components/Header";
import Button from "./components/Button";
import Card from "./components/Card";
import TestimonialCard from "./components/TestimonialCard";
import Footer from "./components/Footer";

import Check from "./assets/check.svg";
import Manicure from "./assets/manicure.svg";
import Gel from "./assets/gel.svg";
import NailArt from "./assets/nail-art.svg";
import HeroRectangleOne from "./assets/images/rectangleOne.png";
import HeroRectangleTwo from "./assets/images/rectangleTwo.png";
import ProfileImageOne from "./assets/images/testimonials/profileOne.jpg";
import ProfileImageTwo from "./assets/images/testimonials/profileTwo.png";
import ProfileImageThree from "./assets/images/testimonials/profileThree.png";

import { useState } from "react";

export default function Home() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    // Função de envio de e-mail.
    async function dispararEmail(data: { email: string; message: string }) {
        const response = await fetch("/api/send-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const body = await response.json().catch(() => ({}));
            throw new Error(body.error ?? "Erro ao enviar mensagem.");
        }
    }

    async function enviarFormulario(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            await dispararEmail({ email, message });

            alert("Mensagem enviada com sucesso!");

            setEmail("");
            setMessage("");
        } catch {
            alert("Erro ao enviar mensagem. Tente novamente.");
        }
    }

    return (
        <>
            <Header />

            {/* HERO */}
            <section id="hero">
                <span className="desktop-only">
                    <img
                        src={HeroRectangleTwo}
                        alt="Imagem decorativa da tela inicial"
                    />
                </span>

                <img
                    src={HeroRectangleOne}
                    alt="Imagem principal da tela inicial"
                />

                <div className="container content">
                    <p className="desktop-only">
                        Bem-vinda à The Nail Lounge
                    </p>

                    <h1>
                        Suas unhas, sua essência,
                        sua magia!
                    </h1>

                    <p>
                        Realce sua beleza com unhas impecáveis!
                        Na The Nail Lounge, cada detalhe é pensado
                        para proporcionar cuidado, estilo e
                        aquele toque especial que você merece.
                    </p>

                    <div className="flex gap-1">
                        <span>
                            <Button
                                text="Agendar horário"
                                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                            />
                        </span>

                        <span className="desktop-only">
                            <Button
                                text="Conheça nossos serviços"
                                secondary
                                onClick={() => document.getElementById("solution")?.scrollIntoView({ behavior: "smooth" })}
                            />
                        </span>
                    </div>
                </div>
            </section>

            {/* SOLUTIONS */}
            <section className="container" id="solution">
                <header>
                    <span>
                        <h2>Nossos serviços</h2>

                        <span className="desktop-only">
                            <h2>Beleza em cada detalhe</h2>
                        </span>
                    </span>

                    <p>
                        Seu momento de cuidado começa aqui! A{" "}
                        <strong>The Nail Lounge</strong>{" "}
                        oferece serviços de manicure, pedicure,
                        esmaltação em gel e nail art para
                        valorizar seu estilo e sua personalidade.
                    </p>
                </header>


                <section className="even-columns">

                    <Card
                        icon={Manicure}
                        title="Manicure e Pedicure"
                        description="Cuide das suas mãos e pés com carinho e atenção aos detalhes, deixando suas unhas sempre lindas e bem cuidadas."
                    />

                    <Card
                        icon={Gel}
                        title="Esmaltação em Gel"
                        description="Tenha unhas com brilho intenso, acabamento impecável e maior durabilidade para acompanhar sua rotina."
                    />

                    <Card
                        icon={NailArt}
                        title="Nail Art"
                        description="Transforme suas unhas em uma expressão do seu estilo com desenhos, cores e detalhes personalizados."
                    />

                </section>

            </section>

            {/* TESTIMONIALS */}
            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">
                            Experiências que inspiram
                        </p>

                        <h2>Cada cliente é especial!</h2>
                    </span>

                    <p>
                        Nada melhor do que reservar um momento
                        para cuidar de si mesma! Conheça algumas
                        experiências que representam o carinho,
                        a dedicação e a beleza que queremos
                        proporcionar na The Nail Lounge.
                    </p>
                </header>

                <section className="carousel">
                    <div className="carousel-content">
                        <TestimonialCard
                            image={ProfileImageOne}
                            name="Mariana Alves"
                            role="Depoimento ilustrativo"
                            testimony="Adorei o atendimento! Minhas unhas ficaram delicadas e muito bem feitas. Com certeza voltarei."
                            stars={5}
                        />

                        <TestimonialCard
                            image={ProfileImageTwo}
                            name="Camila Martins"
                            role="Depoimento ilustrativo"
                            testimony="Fiz esmaltação em gel e adorei o resultado. O brilho e a durabilidade me surpreenderam!"
                            stars={5}
                        />

                        <TestimonialCard
                            image={ProfileImageThree}
                            name="Juliana Ribeiro"
                            role="Depoimento ilustrativo"
                            testimony="Adorei os detalhes da nail art! Ficou exatamente como eu queria, e o atendimento foi muito atencioso."
                            stars={4}
                        />
                    </div>

                    <div className="carousel-content">
                        <TestimonialCard
                            image={ProfileImageOne}
                            name="Mariana Alves"
                            role="Depoimento ilustrativo"
                            testimony="Adorei o atendimento! Minhas unhas ficaram delicadas e muito bem feitas. Com certeza voltarei."
                            stars={5}
                        />

                        <TestimonialCard
                            image={ProfileImageTwo}
                            name="Camila Martins"
                            role="Depoimento ilustrativo"
                            testimony="Fiz esmaltação em gel e adorei o resultado. O brilho e a durabilidade me surpreenderam!"
                            stars={5}
                        />

                        <TestimonialCard
                            image={ProfileImageThree}
                            name="Juliana Ribeiro"
                            role="Depoimento ilustrativo"
                            testimony="Adorei os detalhes da nail art! Ficou exatamente como eu queria, e o atendimento foi muito atencioso."
                            stars={4}
                        />
                    </div>
                </section>
            </section>

            {/* PRICING */}
            <section id="pricing" className="container">
                <header>

                    <p className="desktop-only">Serviços e valores</p>
                    <h2>Escolha seu momento de beleza</h2>
                </header>
                <section className="even-columns gap-1.5">
                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Clássico</h3>
                            <p>O cuidado essencial para manter suas unhas sempre lindas e bem cuidadas.</p>
                        </span>

                        <h2>Consulte o valor</h2>

                        <Button text="Agendar horário" secondary />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Manicure tradicional</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Esmaltação com acabamento delicado</p>
                        </span>
                    </div>

                    <div className="pricing-card premium">
                        <span className="bonus">
                            <p>UM TOQUE DE SOFISTICAÇÃO</p>
                        </span>

                        <span className="plan">
                            <h3>Signature Premium</h3>
                            <p>Para quem ama unhas impecáveis e deseja um acabamento ainda mais especial.</p>
                        </span>

                        <span className="price">
                            <h2>Consulte o valor</h2>
                            <p></p>
                        </span>

                        <Button
                            text="Agendar horário"
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                        />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Preparação e cuidado das unhas</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Esmaltação em gel</p>
                        </span>

                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Detalhes personalizados de nail art</p>
                        </span>
                    </div>

                </section>
            </section>

            {/* CONTACT */}
            <section id="contact" className="container">
                <header>
                    <p>Envie sua dúvida</p>

                    <h2>Entre em contato</h2>

                    <p>
                        Quer agendar um horário, conhecer nossos serviços
                        ou esclarecer alguma dúvida?
                        A The Nail Lounge está à disposição para atender você!
                    </p>
                </header>

                <form onSubmit={enviarFormulario}>
                    <input
                        type="email"
                        placeholder="Seu melhor e-mail"
                        aria-label="Seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Como podemos ajudar você?"
                        aria-label="Mensagem"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Enviar
                    </button>

                </form>

            </section>

            <Footer />
        </>
    );
}
