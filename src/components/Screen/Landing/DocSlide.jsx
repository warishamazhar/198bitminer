// src/components/DocSlide.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import shadow from "../../../assets/Landing/shadow.png";
import documentation from "../../../assets/Landing/documentation.png";
import poweredPic from "../../../assets/Landing/poweredPic.png";
import liveChatPic from "../../../assets/Landing/liveChatPic.png";

const slides = [
  {
    title: "Documentation",
    description: "Participant learning platform",
    buttonText: "Start Learning",
    buttonLink: "/",
    image: documentation,
    imageAlt: "Documentation Illustration",
  imageBottom: "-bottom-[20px]",
    height: "h-[457px]",
    theme: "purple",
  },
  {
    title: "AI powered",
    description:
      "Suggest optimal business strategies based on historical data and market.",
    buttonText: "Get Started",
    buttonLink: "/",
    image: poweredPic,
    imageAlt: "AI Powered Illustration",
   imageBottom: "-bottom-[150px]",
    height: "lg:h-[517px] h-[457px]",
    theme: "blue",
  },
  {
    title: "Live Chat",
    description:
      "Platform where you can ask a question to experienced participants",
    buttonText: "Find a mentor",
    buttonLink: "/",
    image: liveChatPic,
    imageAlt: "Live Chat Illustration",
   imageBottom: "-bottom-[10px]",
    height: "h-[457px]",
    theme: "white",
  },
];

const themeStyles = {
  purple: {
    border: "border-purple-400/40",
    glow: "from-purple-600/40",
    button: "border-purple-400/50 hover:bg-purple-500/10",
  },
  blue: {
    border: "border-blue-400/40",
    glow: "from-blue-600/40",
    button: "border-blue-400/50 hover:bg-blue-500/10",
  },
  white: {
    border: "border-white/40",
    glow: "from-white/30",
    button: "border-white/40 hover:bg-white/10",
  },
};

const Card = ({
  title,
  description,
  buttonText,
  buttonLink,
  image,
  imageAlt,
  imageBottom,
  height,
  theme,
}) => {
  const styles = themeStyles[theme];

  return (
    <div
      className={`${height} lg:h-[451px]
      relative overflow-hidden rounded-[24px]
      bg-[#050508]
      border ${styles.border}
      p-[40px] lg:p-[28px]
      w-full
      text-[#E6EAF2]
      transition-transform duration-300 hover:-translate-y-2`}
    >
      {/* Bottom glow */}
      <div
        className={`absolute inset-x-0 bottom-0 h-[140px]
        bg-gradient-to-t ${styles.glow} to-transparent
        opacity-70 blur-[50px] pointer-events-none`}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
  {/* Title + Description */}
  <div className="flex flex-col space-y-[12px]">
    <span className="text-[24px] font-medium">{title}</span>
    <span className="text-[14.5px] text-white/85 leading-[23px] tracking-[0.01em]">
      {description}
    </span>
  </div>

  {/* Button at bottom center */}
  <div className="mt-auto flex justify-center">
    <a
      href={buttonLink}
      className={`flex items-center justify-center px-6 h-[40px]
      rounded-full bg-black/60
      border ${styles.button}
      backdrop-blur-xl
      text-sm transition-colors`}
    >
      {buttonText}
    </a>
  </div>
</div>

      {/* Top shadow */}
      <img
        src={shadow}
        className="absolute top-0 left-0 w-full pointer-events-none opacity-80"
        alt="Shadow background"
      />

      {/* Illustration */}
      <img
        className={`absolute left-1/2 -translate-x-1/2 ${imageBottom}
        pointer-events-none lg:max-w-[500px]`}
        src={image}
        alt={imageAlt}
      />
    </div>
  );
};

const DocSlide = () => {
  return (
    <div id="packages" className="scroll-mt-[100px] bg-[#050508] py-10">
      {/* Mobile Swiper */}
      <div className="w-full lg:hidden">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <Card {...slide} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Cards */}
      <div className="hidden lg:flex items-center gap-8 max-w-[1170px] mx-auto px-4">
        {slides.map((slide, index) => (
          <Card key={index} {...slide} />
        ))}
      </div>
    </div>
  );
};

export default DocSlide;
