import { useState } from "react";
import Button from "./Button";

const COMMITMENT_IMAGES = [
    {
        src: '/images/commitment-house.webp',
        alt: 'Brick and stone suburban home with front lawn',
    },
    {
        src: '/images/prop-5.webp',
        alt: 'Classic two-story residence with wraparound porch',
    },
    {
        src: '/images/prop-2.webp',
        alt: 'Contemporary minimalist white residential building',
    },
];

const STATS = [
    { value: '10', label: 'Years of Experience' },
    { value: '4,3K', label: 'Revenue' },
    { value: '100', label: 'Project Done' },
];

function CommitmentSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="about" className="py-5 my-lg-4">
            <div className="container px-3 px-lg-4">
                <div className="row align-items-center g-4 mb-4 mb-lg-5">
                    <div className="col-lg-5">
                        <h2 className="section-heading fw-semibold lh-sm mb-0">
                            Our Commitment to
                            <br />
                            Your Real Estate Success
                        </h2>
                    </div>

                    <div className="col-lg-7">
                        <div className="row g-3 text-center">
                            {STATS.map((stat) => (
                                <div key={stat.label} className="col-4">
                                    <div className="stats-value fw-semibold lh-1 mb-1">
                                        {stat.value}
                                        <span className="text-warning">+</span>
                                    </div>
                                    <div className="text-secondary small">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="row g-4 align-items-stretch">
                    <div className="col-lg-5">
                        <div
                            className="position-relative rounded-4 overflow-hidden h-100"
                            style={{ minHeight: '290px' }}
                        >
                            <img
                                src={COMMITMENT_IMAGES[activeIndex].src}
                                alt={COMMITMENT_IMAGES[activeIndex].alt}
                                loading="lazy"
                                decoding="async"
                                className="w-100 h-100 object-fit-cover"
                            />

                            <div className="position-absolute bottom-0 start-0 m-3 bg-white p-1 rounded-3 shadow-sm d-flex gap-1">
                                {COMMITMENT_IMAGES.map((img, index) => (
                                    <button
                                        key={img.src}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        aria-label={`View property photo ${index + 1}`}
                                        aria-pressed={activeIndex === index}
                                        className={`p-0 bg-transparent rounded-2 overflow-hidden ${activeIndex === index ? 'border border-2 border-warning' : 'border-0 opacity-75'
                                            }`}
                                        style={{ width: '48px', height: '44px' }}
                                    >
                                        <img
                                            src={img.src}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="w-100 h-100 object-fit-cover d-block"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="bg-light rounded-4 p-4 h-100">
                            <p className="small lh-base text-body mb-0">
                                At Havenly, we are dedicated to redefining the real estate landscape through
                                innovative development and a deep commitment to quality. With years of experience
                                in the industry, our team of experts brings a wealth of knowledge and a keen eye
                                for detail to every project we undertake. We specialize in creating thoughtful,
                                sustainable spaces that enrich communities and elevate the living experience.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-3 d-flex flex-column justify-content-between gap-4">
                        <div className="bg-light rounded-4 p-4">
                            <p className="small lh-base text-body mb-0">
                                Our focus is not just on building properties; it&apos;s about crafting
                                environments where people can thrive. We take pride in showcasing only our
                                projects, demonstrating our expertise and passion for what we do.
                            </p>
                        </div>

                        <div>
                            <Button>
                                <span>Learn More</span>
                                <i className="bi bi-arrow-right"></i>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};


export default CommitmentSection;