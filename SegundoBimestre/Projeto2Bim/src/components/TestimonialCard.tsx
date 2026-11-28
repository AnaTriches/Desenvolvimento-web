import Star from "../assets/images/testimonials/star.svg";
import StarOuter from "../assets/images/testimonials/starOuter.svg";

type TestimonialCardProps = {
    image: string;
    name: string;
    role: string;
    testimony: string;
    stars: number;
};

export default function TestimonialCard({
    image,
    name,
    role,
    testimony,
    stars
}: TestimonialCardProps) {
    return (
        <div className="carousel-card">
            <img src={image} alt={`Foto de ${name}`} />

            <span className="testimony">
                <p>{testimony}</p>
            </span>

            <span className="rating">
                {Array.from({ length: 5 }, (_, index) => (
                    <img
                        key={index}
                        src={index < stars ? Star : StarOuter}
                        alt={index < stars ? "Estrela preenchida" : "Estrela vazia"}
                        width={22}
                        height={20}
                    />
                ))}
            </span>

            <span className="names">
                <p>{name}</p>
                <p>{role}</p>
            </span>
        </div>
    );
}
