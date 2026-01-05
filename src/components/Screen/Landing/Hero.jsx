import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Star,
  CheckCircle,
  Globe,
  Award,
  Clock,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { LandingRouters } from "../../../constants/routes";

const Hero = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState({
    participants: 3476318,
    joined: 217,
    profit: 1317726919,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => ({
        participants: prev.participants + Math.floor(Math.random() * 3),
        joined: prev.joined + (Math.random() > 0.7 ? 1 : 0),
        profit: prev.profit + Math.floor(Math.random() * 10000),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Zap, text: "Instant Execution", sub: "0.5s average" },
    { icon: Shield, text: "Military Grade", sub: "Security" },
    { icon: BarChart3, text: "Smart AI", sub: "Analytics" },
    { icon: Clock, text: "24/7", sub: "Monitoring" },
  ];

  return (
    <div className="relative min-h-screen bg-rich-black overflow-hidden">
      {/* Background */}
      {/* Background */}
<div className="absolute inset-0">
  <motion.div
    className="absolute top-1/3 left-1/2 -translate-x-1/2
    w-[900px] h-[900px]
    bg-purple-600/14
    blur-[260px]
    rounded-full"
  />

  <motion.div
    className="absolute bottom-0 right-0
    w-[700px] h-[700px]
    bg-fuchsia-500/10
    blur-[280px]
    rounded-full"
  />

  {/* Dark vignette */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85 pointer-events-none" />
</div>


      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-28 text-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-4 bg-purple-500/10 border border-purple-400/30 rounded-full px-8 py-4 backdrop-blur-xl mb-10 shadow-[0_0_30px_rgba(168,85,247,0.25)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Award className="w-5 h-5 text-purple-400" />
          <span className="text-ecru font-semibold text-sm">
            TRUSTED BY 3M+ INVESTORS
          </span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-purple-400 fill-current" />
            ))}
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-ecru">
            Take Full Control of Your Wealth
          </span>
          <br />
          <span className="gradient-text inline-flex items-center gap-3">
            with 198 bit miner AI
            <Sparkles className="w-7 h-7 text-purple-400" />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <p className="text-xl text-beaver max-w-2xl mx-auto mb-12">
          Experience the next generation of decentralized investment.
          <span className="text-ecru font-semibold">
            {" "}
            Join millions
          </span>{" "}
          earning passive income daily with our AI-powered platform.
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {[
            {
              icon: Users,
              value: count.participants.toLocaleString(),
              label: "Participants",
            },
            {
              icon: TrendingUp,
              value: `+${count.joined}`,
              label: "24h Joined",
            },
            {
              icon: Shield,
              value: `$${(count.profit / 1000000).toFixed(1)}M`,
              label: "Total Profit",
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="relative bg-black-500/10 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-xl
              shadow-[0_0_40px_rgba(168,85,247,0.25)]"
              whileHover={{ scale: 1.08 }}
            >
              <stat.icon className="w-7 h-7 text-green-400 mb-3 mx-auto" />
              <div className="text-ecru font-bold text-xl">
                {stat.value}
              </div>
              <div className="text-beaver text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        {/* <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
          <motion.button
  className="
    relative
    bg-black
    text-white
    font-bold
    px-10 py-5
    rounded-2xl
    text-lg
    flex items-center gap-3 justify-center
    border border-purple-500/40
    backdrop-blur-xl
    shadow-[0_0_35px_rgba(168,85,247,0.45)]
    before:absolute before:inset-0
    before:rounded-2xl
    before:bg-gradient-to-r before:from-purple-600/30 before:to-fuchsia-600/30
    before:opacity-0 hover:before:opacity-100
    before:transition-opacity
  "
  whileHover={{ scale: 1.06 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => navigate(LandingRouters.USER_REGISTER)}
>
  <Sparkles className="w-5 h-5 text-purple-400" />
  Start Earning Now
  <ArrowRight className="w-5 h-5" />
</motion.button>


          <motion.button
            className="border border-blue-400/40 text-ecru px-10 py-5 rounded-2xl text-lg backdrop-blur-xl bg-purple-500/5"
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(LandingRouters.USER_LOGIN)}
          >
            View Platform Stats
          </motion.button>
        </div> */}

        {/* X3 Card */}
        {/* X3 + Features Layout */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-24">

  {/* X3 Card - LEFT */}
  {/* X3 Card - LEFT */}
<motion.div
  className="
    relative
    overflow-hidden
    bg-gradient-to-br from-black to-fuchsia-600/10
    border border-purple-200/40 rounded-3xl p-12
    backdrop-blur-xl
    shadow-[0_0_60px_rgba(168,85,247,0.35)]
  "
 whileHover={{
  scale: 1.04,
  boxShadow: "0 0 90px rgba(168,85,247,0.55)",
}}

>

  {/* Animated moving lines */}
  <motion.div
    className="absolute inset-0 pointer-events-none"
    initial={{ backgroundPosition: "0% 0%" }}
    animate={{ backgroundPosition: ["0% 0%", "200% 200%"] }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{
      backgroundImage: `
        linear-gradient(
          120deg,
          transparent 40%,
          rgba(168,85,247,0.18) 50%,
          transparent 60%
        )
      `,
      backgroundSize: "200% 200%",
    }}
  />

  {/* Secondary subtle line */}
  <motion.div
    className="absolute inset-0 pointer-events-none"
    initial={{ backgroundPosition: "200% 0%" }}
    animate={{ backgroundPosition: ["200% 0%", "0% 200%"] }}
    transition={{
      duration: 28,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{
      backgroundImage: `
        linear-gradient(
          60deg,
          transparent 45%,
          rgba(236,220,190,0.08) 50%,
          transparent 55%
        )
      `,
      backgroundSize: "200% 200%",
    }}
  />

  {/* Content */}
  <div className="relative z-10">
   <div
  className="
  filter: contrast(1.05);
  
    text-8xl
    font-black
    mb-4
    bg-gradient-to-b
    from-[#ffffff]
    via-[#d6d6d6]
    to-[#9a9a9a]
    bg-clip-text
    text-transparent
  "
  style={{
    textShadow: `
      0 1px 0 rgba(255,255,255,0.6),
      0 3px 3px rgba(0,0,0,0.9),
      0 6px 10px rgba(0,0,0,0.85)
    `,
    WebkitTextStroke: "0.5px rgba(0,0,0,0.4)",
  }}
>
  X3
</div>


    <h3 className="text-2xl text-ecru font-bold mb-2">
      MULTIPLIER PROTOCOL
    </h3>

    <p className="text-beaver mb-6">
      Advanced AI-powered investment multiplier
    </p>

    <div className="flex flex-wrap gap-4">
      {["Smart Contract", "Blockchain Verified", "AI Powered", "Secure"].map(
        (tag) => (
          <span
            key={tag}
            className="
              px-5 py-2
              bg-green-500/15
              border border-green-400/30
              rounded-full
              text-sm text-ecru
              flex items-center gap-2
            "
          >
            <CheckCircle className="w-4 h-4 text-green-800" />
            {tag}
          </span>
        )
      )}
    </div>
  </div>
</motion.div>


  {/* Features Grid - RIGHT (2x2) */}
  <div className="grid grid-cols-2 gap-6">
    {features.map((f) => (
      <motion.div
        key={f.text}
        className="bg-purple-500/10 border border-purple-400/30
        rounded-2xl px-6 py-6 backdrop-blur-xl
        shadow-[0_0_35px_rgba(168,85,247,0.25)]"
        whileHover={{ scale: 1.06 }}
      >
        <f.icon className="w-6 h-6 text-green-800 mb-3" />
        <div className="text-ecru font-semibold text-sm">{f.text}</div>
        <div className="text-beaver text-xs">{f.sub}</div>
      </motion.div>
    ))}
  </div>

</div>
{/* CTA - Bottom */}
<div className="flex flex-col sm:flex-row gap-6 justify-center mt-10">
  <motion.button
    className="
      relative
      bg-black
      text-white
      font-bold
      px-10 py-5
      rounded-2xl
      text-lg
      flex items-center gap-3 justify-center
      border border-purple-500/40
      backdrop-blur-xl
      shadow-[0_0_35px_rgba(168,85,247,0.45)]
      before:absolute before:inset-0
      before:rounded-2xl
      before:bg-gradient-to-r before:from-purple-600/30 before:to-fuchsia-600/30
      before:opacity-0 hover:before:opacity-100
      before:transition-opacity
    "
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => navigate(LandingRouters.USER_REGISTER)}
  >
    <Sparkles className="w-5 h-5 text-purple-400" />
    Start Earning Now
    <ArrowRight className="w-5 h-5" />
  </motion.button>

  <motion.button
    className="border border-blue-400/40 text-ecru px-10 py-5 rounded-2xl
    text-lg backdrop-blur-xl bg-purple-500/5"
    whileHover={{ scale: 1.05 }}
    onClick={() => navigate(LandingRouters.USER_LOGIN)}
  >
    View Platform Stats
  </motion.button>
</div>


        {/* Feature Cards */}
        {/* <div className="flex flex-wrap justify-center gap-6">
          {features.map((f) => (
            <motion.div
              key={f.text}
              className="bg-purple-500/10 border border-purple-400/30 rounded-2xl px-6 py-5 backdrop-blur-xl
              shadow-[0_0_35px_rgba(168,85,247,0.25)]"
              whileHover={{ scale: 1.07 }}
            >
              <f.icon className="w-6 h-6 text-blue-800 mb-2 mx-auto" />
              <div className="text-ecru font-semibold text-sm">{f.text}</div>
              <div className="text-beaver text-xs">{f.sub}</div>
            </motion.div>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default Hero;
