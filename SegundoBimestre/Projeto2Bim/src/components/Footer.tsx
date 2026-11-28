import "../styles/footer.css";
import Logo from "../assets/logo.svg";
import Instagram from "../assets/instagram.svg";
import Facebook from "../assets/facebook.svg";
import Youtube from "../assets/youtube.svg";

export default function Footer() {
    return (
        <footer id="footer">
            <div className="container footer-content">

                <div className="footer-brand">
                    <img
                        src={Logo}
                        alt="Logo The Nail Lounge"
                        width={220}
                        height={80}
                    />
                    
                    <div className="footer-socials">
                        <img src={Instagram} alt="Instagram" />
                        <img src={Facebook} alt="Facebook" />
                        <img src={Youtube} alt="YouTube" />
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Empresa</h3>

                    <a href="#hero">Sobre nós</a>
                    <a href="#testimonials">Depoimentos</a>
                    <a href="#contact">Contato</a>
                </div>

                <div className="footer-links">
                    <h3>Serviços</h3>

                    <a href="#solution">Manicure e Pedicure</a>
                    <a href="#solution">Esmaltação em Gel</a>
                    <a href="#solution">Nail Art</a>
                </div>

                <div className="footer-links">
                    <h3>Informações</h3>

                    <a href="#pricing">Serviços e valores</a>
                    <a href="#contact">Agendamento</a>
                    <a href="#contact">Dúvidas</a>
                </div>

            </div>
        </footer>
    );
}