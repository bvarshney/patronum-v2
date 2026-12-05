import gsap from "gsap";
import { useEffect, useRef, useState } from "react"
import useWindowSize from "@/components/Header/useWindowSize";
import Image from "next/image";
import DemoButton from "@/components/Buttons/DemoButton";
import CallButton from "@/components/Buttons/CallButton";
import ScrollButton from "@/components/Buttons/ScrollButton";

const heroSlides = [
    {
        index: 0,
        img: "/assets/home/hero-image1.png", 
        width: 840,
        height: 424, 
        heading: "Day one, sorted!",
        subpara: "Onboarding, offboarding and access, handled automatically.",
    },
    {
        index: 1,
        img: "/assets/home/hero-image2.png",
        width: 838,
        height: 402,
        heading: "One company. One voice.",
        subpara: "Consistent signatures and shared contacts, company-wide, automatically.",
    },
    {
        index: 2, 
        img: "/assets/home/hero-image3.png",
        width: 769,
        height: 510,
        heading: "Every file, accounted for",
        subpara: "See who owns what and who can open it. Fix it in a click.",
    },
];

const SLIDE_DURATION = 4000;

export default function Hero() {
    const { width } = useWindowSize();

    const section = useRef(null);
    const para = useRef(null);
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setActiveSlide((prev) => (prev + 1) % heroSlides.length);
        }, SLIDE_DURATION);
        return () => clearTimeout(timer);
    }, [activeSlide]);

    useEffect(() => {
        const isFirstTimeLoading = sessionStorage.getItem('hasVisited') === null;
        let delayTime = isFirstTimeLoading ? 3.4 : 0.6;

        let ctx = gsap.context(() => {
            const heroPara = para.current;
            const heroAnim = section.current.querySelectorAll(".hero-anim .span");

            const tl = gsap.timeline();

            tl.from(".hero-badge-anim", {
                y: 20,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
            }, `+=${delayTime}`)
                .fromTo(heroAnim, 0.8, {
                yPercent: 105,
            }, {
                yPercent: 0,
                stagger: 0.1,
                ease: 'power2.out',
            }, '-=0.3')
                .fromTo(heroPara, 0.4, {
                    yPercent: 100,
                    opacity: 0
                }, {
                    yPercent: 0,
                    opacity: 1,
                    ease: "Power2.out",
                    stagger: 0.1,
                }, '-=0.8')
                .from('.hero-button-anim', 0.8, {
                    y: 30,
                    opacity: 0,
                    ease: "power2.out",
                }, '-=0.8')
                .fromTo(".hero-svg-circle", {
                    strokeDasharray: "0% 300%",
                }, {
                    strokeDasharray: "310% 300%",
                    duration: 1.5,
                    ease: "power2.out",
                }, '-=0.8')
                .from(".scroll-img-container", {
                    y: -10,
                    opacity: 0,
                    duration: 0.8
                }, '-=0.5')
                .fromTo('.hero-img', 2, {
                    x: 100,
                    opacity: 0
                }, {
                    x: 0,
                    opacity: 1,
                    ease: "expo.out",
                }, '-=2');
        });
        return () => ctx.revert();
    }, []);

    return (
        <>
            <section ref={section} id="hero" className="lg:h-screen w-screen h-fit">
                <div className="container-lg relative lg:mb-0 mb-[10vw]">
                    <div className="lg:px-[4vw] lg:flex lg:items-center lg:justify-between h-full w-full lg:mb-0 mb-[10vw] md:mb-[15vw]">
                        {/* Bottom-align both columns so the slider text lines up with the buttons */}
                        <div className="lg:flex lg:items-end lg:justify-between w-full">
                            <div className="pt-[25vw] gap-y-[7vw] flex-col w-full flex md:pt-[20vw] lg:pt-0 lg:gap-y-10 lg:w-[41vw] lg:shrink-0">
                                <div className="flex flex-col gap-y-[4vw] md:gap-y-[3vw] lg:gap-y-[1.5vw]">
                                    <Image
                                        className="hero-badge-anim lg:w-[8vw] md:w-[22vw] w-[35vw] h-auto"
                                        src="/assets/home/google-cloud-partner.svg"
                                        width={132}
                                        height={36}
                                        priority
                                        alt="Google Cloud Partner"
                                    />
                                    <h1 className='title-5xl text-[4.1vw]! hero-anim flex flex-wrap justify-start items-end space-y-[2vw] lg:space-y-0 !text-[13vw] lg:!text-[4.1vw]'>
                                        <div className='overflow-hidden lg:w-full mb-[1vw] w-fit'>
                                            <span className="span block">Your <span className="text-primary">Complete</span>{" "}</span>
                                        </div>
                                        <div className="overflow-hidden w-fit mr-2 lg:mr-0">
                                            <Image className="span lg:w-[12.5vw] md:w-[32vw] w-[35vw]" src="/assets/home/google.svg" priority={false} width={250} height={100} alt="google logo image" />
                                        </div>
                                        <div className="overflow-hidden w-fit lg:ml-[1.4vw] tablet:ml-0">
                                            <Image className="span lg:mt-[0.2vw] md:mt-[3vw] mt-[2.5vw] lg:w-[20vw] md:w-[50vw] w-[45vw]" src="/assets/home/workspace.svg" priority={false} width={400} height={100} alt="google workspace image" />
                                        </div>
                                        <span className="hidden">Google Workspace{" "}</span>
                                        <div className='overflow-hidden w-full'>
                                            <span className="span block leading-[115%]">Manager</span>
                                        </div>
                                    </h1>
                                </div>

                                <p ref={para} className="lg:text-[1.25vw] lg:w-[30vw] md:mb-0 font-medium md:text-[4vw] md:w-full text-[5vw] mb-[5vw]">
                                    The only tool you'll ever need to streamline your Google Workspace management and data security.
                                </p>

                                <div className="flex md:gap-[2vw] flex-col md:flex-row gap-[5vw]">
                                    <DemoButton className="hero-button-anim" />
                                    <CallButton />
                                </div>
                            </div>

                            <div className="hero-img lg:flex-1 lg:min-w-0 lg:block relative hidden lg:left-[1vw]">
                                {/* Image is wider than its column (like the reference) and stays centred over the heading */}
                                <div className="grid items-center w-full lg:w-[40vw] lg:max-w-none relative lg:left-1/2 lg:-translate-x-1/2">
                                    {heroSlides.map((slide) => (
                                        <Image
                                            key={slide.index}
                                            src={slide.img}
                                            alt={slide.heading}
                                            width={slide.width}
                                            height={slide.height}
                                            sizes="55vw"
                                            priority={slide.index === 0}
                                            className={`[grid-area:1/1] w-full h-auto z-[5] transition-opacity duration-700 ease-in-out ${activeSlide === slide.index ? "opacity-100" : "opacity-0"}`}
                                        />
                                    ))}
                                </div>

                                <div className="grid text-center mt-[2vw]">
                                    {heroSlides.map((slide) => (
                                        <div
                                            key={slide.index}
                                            aria-hidden={activeSlide !== slide.index}
                                            className={`[grid-area:1/1] transition-all duration-700 ease-in-out ${activeSlide === slide.index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
                                        >
                                            <h2 className="title-2xl font-medium text-[#414141] leading-[1.1]">{slide.heading}</h2>
                                            <p className="content-p mt-[0.8vw]">{slide.subpara}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Progress bars sit below the text without affecting alignment */}
                                <div className="lg:absolute lg:top-full lg:inset-x-0 flex justify-center gap-2 mt-8">
                                    {heroSlides.map((slide) => (
                                        <button
                                            key={slide.index}
                                            type="button"
                                            aria-label={`Show slide ${slide.index + 1}`}
                                            onClick={() => setActiveSlide(slide.index)}
                                            className={`relative h-[6px] rounded-full overflow-hidden bg-[#dadce0] hover:bg-[#bdc1c6] transition-all duration-500 ${activeSlide === slide.index ? "w-16" : "w-12"}`}
                                        >
                                            {activeSlide === slide.index && (
                                                <span
                                                    className="hero-slide-progress absolute inset-0 rounded-full bg-primary origin-left"
                                                    style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <ScrollButton />
                </div>
            </section>
        </>
    )
}