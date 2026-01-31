// FAQSection component (top-level, after imports)
function FAQSection() {
  const [open, setOpen] = useState(null);
  // 'faqs' must be in scope; assumed to be defined in the file
  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border-b border-gray-300">
          <button
            className="flex items-center justify-between w-full py-4 focus:outline-none"
            onClick={() => setOpen(open === index ? null : index)}
            aria-expanded={open === index}
            aria-controls={`faq-answer-${index}`}
          >
            <span className="[font-family:'Inter',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal] text-left">
              {faq.question}
            </span>
            <span>
              <PlusIcon className={`w-6 h-6 transform transition-transform duration-200 ${open === index ? 'rotate-45 text-blue-700' : ''}`} />
            </span>
          </button>
          {open === index && (
            <div
              id={`faq-answer-${index}`}
              className="[font-family:'Inter',Helvetica] text-lg text-gray-700 px-2 pb-4 animate-fadein"
            >
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

import {
  CheckCircle2Icon,
  CheckIcon,
  PlayIcon,
  PlusIcon,
  StarIcon,
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import logos from "../../lib/logos";
import HeroParticles from "../../components/HeroParticles";
import AnimatedText from "../../components/AnimatedText";
import React, { useEffect, useState } from "react";

import WebinarTimer from "../../components/WebinarTimer";


const navigationItems = [
  { label: "Home", active: true },
  { label: "Blogs", active: false },
  { label: "Programs", active: false },
  { label: "Services", active: false },
  { label: "About Us", active: false },
  { label: "What's New", active: false },
];

const heroFeatures = [
  "Designed by 500 FAANG+ experts",
  "Live training and mock interviews",
  "25000+ tech professionals trained",
];

const testimonials = [
  {
    name: "Pranjal Gupta",
    role: "Lead Data Engineer @ Innovaccer",
    avatar: "/attached_assets/pranjal_1752003812462_1752651967528.jpeg",
    text: "The interview prep and hands-on coaching I received from my mentors were game-changers. Thanks to RoleRaise, I not only cracked the role but also built skills that will last a lifetime.",
  },
  {
    name: "Ratul C.",
    role: "Data Engineer @ Commonwealth Bank of Australia",
    avatar: "/attached_assets/ratul_1752003812462_1752651958804.jpeg",
    text: "Switching companies is challenging, but the comprehensive support from RoleRaise made all the difference in landing my role at CBA.",
  },
  {
    name: "Saurabh Anand",
    role: "Associate Director @ BeOne Medicines",
    avatar: "/attached_assets/Saurabh_1752003812462_1752652621965.jpeg",
    text: "The guidance and encouragement from my RoleRaise mentors helped me secure my Associate Director role. I'm extremely grateful for their support.",
  },
  {
    name: "Sumit Sahagal",
    role: "Product Manager @ NAV USA",
    avatar: "/attached_assets/sumit_1752003812463_1752651985578.jpeg",
    text: "RoleRaise's mentorship and resources were instrumental in my transition to Product Management at NAV.",
  },
  {
    name: "Safal Kumar",
    role: "Program Manager @ Sigmoid India",
    avatar: "/attached_assets/safal_1752003812462_1752651958804.jpeg",
    text: "The personalized coaching and industry insights from RoleRaise helped me land my dream role at Sigmoid.",
  },
  {
    name: "Adam Parry",
    role: "KPMG UK",
    avatar: "/attached_assets/adam parry_1752651930891.jpeg",
    text: "The mentorship and coaching I received were truly transformative. With their expert guidance, I was able to land the perfect role at KPMG UK—something I once thought was out of reach. I can't recommend this program enough for anyone serious about elevating their career!",
  },
];

const features = [
  {
    icon: "/simple-line-icons-graduation.svg",
    title: "Elite Mentorship",
    description:
      "Work 1:1 with real FAANG mentors who've sat on both sides of the interview table.",
    highlighted: false,
  },
  {
    icon: "/teenyicons-bulb-on-outline.svg",
    title: "Proven Roadmap",
    description:
      "A step-by-step system built from thousands of successful tech career transitions.",
    highlighted: false,
  },
  {
    icon: "/hugeicons-mentoring.svg",
    title: "Real Accountability",
    description:
      "Weekly check-ins and community support to keep you on track no more going it alone.",
    highlighted: true,
  },
  {
    icon: "/teenyicons-tick-circle-outline.svg",
    title: "Results That Matter",
    description:
      "Land offers, double your salary, and build a career you love at the world's best companies.",
    highlighted: false,
  },
];

const roadmapSteps = [
  {
    number: "1",
    icon: "/charm-tick.svg",
    title: "Apply & Get Selected",
    description:
      "A selective process to ensure focused, high-quality mentorship.",
    highlighted: false,
  },
  {
    number: "2",
    icon: "/simple-line-icons-graduation.svg",
    title: "Learn with Experienced",
    description:
      "Learn directly from professionals leading real teams and products.",
    highlighted: false,
  },
  {
    number: "3",
    icon: "/fluent-globe-search-20-regular.svg",
    title: "Get Real-World Exposure",
    description:
      "Hands-on experience aligned with actual industry expectations.",
    highlighted: true,
  },
  {
    number: "4",
    icon: "/streamline-ultimate-job-responsibility-bag-hand.svg",
    title: "Land Strong Global Roles",
    description:
      "Be prepared for roles that value skill, impact, and leadership.",
    highlighted: false,
  },
];

const mentors = [
  {
    name: "Rahul Kumar",
    role: "Sales Manager",
    company: "/vector-5.svg",
    image: "/rectangle-92.svg",
  },
  {
    name: "Priyanka R",
    role: "Project Manager",
    company: "/image-5-1.png",
    image: "/rectangle-93.png",
  },
  {
    name: "Faizaan Ahmed",
    role: "Software Developer",
    company: "/image-6.png",
    image: "/rectangle-94.png",
  },
  {
    name: "Rupali Raj",
    role: "Web Designer",
    company: "/lineicons-amazon.svg",
    image: "/rectangle-44.png",
  },
];

const mentorBenefits = [
  "Lorem ipsum dolor sit amet, consectetur",
  "Lorem ipsum dolor sit amet, consectetur",
  "Lorem ipsum dolor sit amet, consectetur",
  "Lorem ipsum dolor sit amet, consectetur",
];

const pricingPlans = [
  {
    name: "RaiseFlow",
    tier: "Starter",
    icon: "/ph-rocket-launch-thin.svg",
    originalPrice: "19,998",
    price: "9,999",
    billing: "Monthly",
    discount: "50% off",
    features: ["Resume & LinkedIn: 1 review", "Mock Interviews: 3"],
    highlighted: true,
  },
  {
    name: "RaiseFlow",
    tier: "Starter",
    icon: "/ph-rocket-launch-thin.svg",
    originalPrice: "19,998",
    price: "9,999",
    billing: "Monthly",
    discount: "50% off",
    features: ["Resume & LinkedIn: 1 review", "Mock Interviews: 3"],
    highlighted: false,
  },
  {
    name: "RaiseFlow",
    tier: "Starter",
    icon: "/ph-rocket-launch-thin.svg",
    originalPrice: "19,998",
    price: "9,999",
    billing: "Monthly",
    discount: "50% off",
    features: ["Resume & LinkedIn: 1 review", "Mock Interviews: 3"],
    highlighted: false,
  },
  {
    name: "RaiseFlow",
    tier: "Starter",
    icon: "/ph-rocket-launch-thin.svg",
    originalPrice: "19,998",
    price: "9,999",
    billing: "Monthly",
    discount: "50% off",
    features: ["Resume & LinkedIn: 1 review", "Mock Interviews: 3"],
    highlighted: true,
  },
  {
    name: "RaiseFlow",
    tier: "Starter",
    icon: "/ph-rocket-launch-thin.svg",
    originalPrice: "19,998",
    price: "9,999",
    billing: "Monthly",
    discount: "50% off",
    features: ["Resume & LinkedIn: 1 review", "Mock Interviews: 3"],
    highlighted: false,
  },
];

const faqs = [
  {
    question: "What is RoleRaise?",
    answer: "RoleRaise is a career coaching platform that helps tech professionals land top jobs through mentorship, training, and interview preparation.",
  },
  {
    question: "Who are the mentors?",
    answer: "Our mentors are experienced professionals from FAANG and other top tech companies, offering real-world guidance and support.",
  },
  {
    question: "How does the program work?",
    answer: "You get matched with a mentor, follow a proven roadmap, and receive personalized coaching, mock interviews, and feedback.",
  },
  {
    question: "What is the success rate?",
    answer: "Over 80% of our participants land offers at their target companies within 6 months of completing the program.",
  },
];

const footerQuickLinks = [
  "Home",
  "Blogs",
  "Programs",
  "About Us",
  "What's New",
];
const footerServices = [
  "Career Coaching",
  "Skill Development",
  "Interview Preparation",
  "Online Workshops",
];
const footerLegalLinks = [
  "Privacy Policy",
  "Terms of Service",
  "Refund Policy",
  "Cookie Policy",
  "Disclaimer",
];

// Helper for arrow navigation
function useTestimonialSlider(total: number, visible: number = 3) {
  const [start, setStart] = useState(0);
  const maxStart = Math.max(0, total - visible);
  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(maxStart, s + 1));
  return { start, prev, next, maxStart };
}

export const LandingPage = (): JSX.Element => {
  const { start, prev, next, maxStart } = useTestimonialSlider(testimonials.length, 3);
  return (
    <div className="bg-white w-full min-w-[1440px] min-h-screen relative">
      <header className="flex items-center justify-between px-20 py-6">
        <img
          className="w-[188px] h-[59px] object-cover"
          alt="Logo"
          src="/screenshot-2026-01-26-095912-3.png"
        />

        <nav className="flex gap-[58px]">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className={`[font-family:'Inter',Helvetica] font-normal text-xl text-center tracking-[0] leading-[normal] whitespace-nowrap ${
                item.active ? "text-[#235de5]" : "text-black"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="px-20 py-12 relative" style={{ minHeight: 480 }}>
        <HeroParticles />
        <div className="grid grid-cols-2 gap-8 items-center relative z-10">
          <div>
            <h1 className="elementor-heading-title elementor-size-default text-[55px] font-bold leading-[1.1] mb-8 flex flex-col" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 700, letterSpacing: '0.01em'}}>
              <span>
                <AnimatedText text="Get " delay={90} />
                <AnimatedText text="tech interview-ready" delay={90} className="txt_on_middle text-[#235de5]" />
                <AnimatedText text=" to navigate a" delay={90} />
              </span>
              <span>
                <AnimatedText text="tough job market" delay={90} />
              </span>
            </h1>
            <ul className="elementor-icon-list-items mb-8">
              <li className="elementor-icon-list-item flex items-center gap-3 mb-2">
                <span className="elementor-icon-list-icon text-[#235de5]">
                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-check-circle" viewBox="0 0 512 512" width="24" height="24" fill="#235de5" xmlns="http://www.w3.org/2000/svg"><path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path></svg>
                </span>
                <span className="elementor-icon-list-text text-lg" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>Designed by 500 FAANG+ experts</span>
              </li>
              <li className="elementor-icon-list-item flex items-center gap-3 mb-2">
                <span className="elementor-icon-list-icon text-[#235de5]">
                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-check-circle" viewBox="0 0 512 512" width="24" height="24" fill="#235de5" xmlns="http://www.w3.org/2000/svg"><path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path></svg>
                </span>
                <span className="elementor-icon-list-text text-lg" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>Live training and mock interviews</span>
              </li>
              <li className="elementor-icon-list-item flex items-center gap-3 mb-2">
                <span className="elementor-icon-list-icon text-[#235de5]">
                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-check-circle" viewBox="0 0 512 512" width="24" height="24" fill="#235de5" xmlns="http://www.w3.org/2000/svg"><path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path></svg>
                </span>
                <span className="elementor-icon-list-text text-lg" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>25000+ tech professionals trained</span>
              </li>
            </ul>
            <div
              className="elementor-heading-title elementor-size-default mb-8 text-lg rounded-lg px-6 py-3"
              style={{
                fontFamily: 'Inter, Helvetica, Arial, sans-serif',
                background: 'rgba(50, 65, 88, 0.07)', // #324158 with low opacity
                color: '#222',
                display: 'inline-block',
              }}
            >
              <strong>Best suitable for:</strong> Software Professionals with <strong>5+</strong> years of experience
            </div>

            <a className="elementor-button elementor-button-link elementor-size-sm bg-[#235de5] text-white py-3 px-8 rounded font-medium inline-block mb-4" href="#web_near_form" id="hero-section_button_open-modal" style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>Register for our FREE webinar</a>
            <WebinarTimer />

          </div>

          <div className="relative w-[360px] h-[380px] mx-auto self-start mt-20">
            {/* Video/image is now 360x360px, top-aligned */}
            <img
              className="w-full h-full rounded-[20px] object-cover"
              alt="Hero"
              src="/rectangle-134.png"
            />
            <PlayIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[48px] h-[48px] text-white" />
          </div>
        </div>
      </section>

      <section className="px-20 py-0">
        <div className="flex items-center gap-8">
          <div className="flex-shrink-0">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal]">
                Our Coaches and Alumni<br />
                Work at the Top Companies
              </h2>
          </div>
          <div className="flex-1 min-w-0">
            <div className="logo-ticker-container">
              <div className="ticker-wrapper whitespace-nowrap animate-scroll flex">
                <div className="ticker-content flex">
                  {logos.concat(logos).map((logo, idx) => (
                    <div className="ticker-item mx-4" key={idx}>
                      <img src={logo} alt="Logo" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-20 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="[font-family:'Inter',Helvetica] font-normal text-4xl md:text-6xl text-center mb-10 max-w-3xl drop-shadow">
            <span className="text-black">Real</span> <span className="text-[#235de5]">success stories</span>
          </h2>
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="border-[#235de5] text-[#235de5] h-[55px] px-8 text-2xl"
            >
              Watch Videos
            </Button>
          </div>
        </div>

        <div className="overflow-hidden w-full flex justify-center">
          <div
            className="flex flex-row gap-8 transition-transform duration-500"
            style={{ transform: `translateX(-${start * (320 + 32)}px)` }}
          >
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-3xl shadow-2xl p-4 flex flex-col justify-between min-h-[120px] min-w-[220px] max-w-[320px] border-2 border-gray-100 transition-transform duration-300 hover:scale-105 group overflow-hidden"
                style={{ opacity: 1, transform: 'none', width: 320 }}
              >
                <div className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-400 opacity-10 rounded-full blur-3xl z-0 animate-pulse" />
                <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-4 border-blue-100 shadow-lg mb-4 z-10 mx-auto" />
                <h3 className="text-lg font-bold text-gray-900 mb-1 z-10 text-center">{testimonial.name}</h3>
                <span className="text-xs text-blue-700 font-semibold mb-2 z-10 text-center block">{testimonial.role}</span>
                <p className="text-sm text-gray-600 mb-0 text-center z-10 break-words flex-1 flex items-center justify-center">{testimonial.text}</p>
                <div className="absolute inset-0 rounded-3xl pointer-events-none z-0" style={{ background: 'linear-gradient(135deg, rgb(147, 197, 253) 0%, rgb(224, 231, 255) 100%)', opacity: 0, transform: 'scale(1.01)' }} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-4 mt-8">
          <button onClick={prev} disabled={start === 0} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition disabled:opacity-50">
            <img className="w-[41px] h-[15px]" alt="Arrow left" src="/arrow-13.svg" />
          </button>
          <button onClick={next} disabled={start === maxStart} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition disabled:opacity-50">
            <img className="w-[41px] h-[15px]" alt="Arrow right" src="/arrow-10.svg" />
          </button>
        </div>

      </section>

      <section className="px-20 py-12">
        <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl text-center tracking-[0] leading-[normal] mb-12">
          We Turn Ambitions into Offers
        </h2>

        <div className="grid grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`rounded-[30px] shadow-[0px_4px_4px_#00000040] ${
                feature.highlighted ? "bg-[#235de5]" : "bg-white"
              }`}
            >
              <CardContent className="p-6 text-center">
                <img
                  className="w-10 h-10 mx-auto mb-4"
                  alt={feature.title}
                  src={feature.icon}
                />
                <h3
                  className={`[font-family:'Inter',Helvetica] font-normal text-2xl tracking-[0] leading-[normal] whitespace-nowrap mb-4 ${
                    feature.highlighted ? "text-white" : "text-black"
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`[font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[0] leading-[normal] ${
                    feature.highlighted ? "text-white" : "text-[#03030375]"
                  }`}
                >
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-20 py-12">
        <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal] mb-8">
          Teach Tools We Teach
        </h2>

        <Card className="bg-white rounded-[30px] shadow-[0px_4px_4px_#00000040] p-8">
          <CardContent>
            <p className="[font-family:'Inter',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </CardContent>
        </Card>

        <div className="flex gap-8 mt-8 justify-center">
          <img className="w-[264px] h-[159px]" alt="Tool" src="/image-10.png" />
          <img
            className="w-[264px] h-[159px] object-cover"
            alt="Tool"
            src="/image-11.png"
          />
          <img
            className="w-[180px] h-[108px] object-cover"
            alt="Tool"
            src="/image-12.png"
          />
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <img
            className="w-[41px] h-[15px]"
            alt="Arrow left"
            src="/arrow-13.svg"
          />
          <img
            className="w-[41px] h-[15px]"
            alt="Arrow right"
            src="/arrow-10.svg"
          />
        </div>
      </section>

      <section className="px-20 py-12">
        <div className="grid grid-cols-2 gap-8 items-center">
          <img
            className="w-full rounded-[30px] object-cover"
            alt="Content"
            src="/rectangle-56.png"
          />
          <div>
            <p className="[font-family:'Inter',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <Button className="bg-[#235de5] text-white h-[55px] px-8 text-2xl [font-family:'Inter',Helvetica] font-normal">
              Start for Free
            </Button>
          </div>
        </div>
      </section>

      <section className="px-20 py-12">
        <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal] text-center mb-12">
          Rolerise Roadmap
        </h2>

        <div className="grid grid-cols-2 gap-8">
          {roadmapSteps.map((step, index) => (
            <div key={index} className="relative">
              <div className="[text-shadow:0px_4px_4px_#00000040] [font-family:'Inter',Helvetica] font-normal text-[#235de5] text-[64px] tracking-[0] leading-[normal] absolute -top-12 left-0">
                {step.number}
              </div>
              <Card
                className={`rounded-[30px] shadow-[0px_4px_4px_#00000040] ${
                  step.highlighted ? "bg-[#235de5]" : "bg-white"
                }`}
              >
                <CardContent className="p-6">
                  <img
                    className="w-[50px] h-[50px] mb-4"
                    alt={step.title}
                    src={step.icon}
                  />
                  <h3
                    className={`[font-family:'Inter',Helvetica] font-normal text-2xl tracking-[0] leading-[normal] whitespace-nowrap mb-4 ${
                      step.highlighted ? "text-white" : "text-black"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`[font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[0] leading-[normal] ${
                      step.highlighted ? "text-white" : "text-[#03030375]"
                    }`}
                  >
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <section className="px-20 py-12">
        <div className="grid grid-cols-2 gap-8 items-center mb-12">
          <div>
            <p className="[font-family:'Inter',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div>
            <Button className="bg-[#235de5] text-white h-[55px] px-8 text-2xl [font-family:'Inter',Helvetica] font-normal">
              Start for Free
            </Button>
          </div>
        </div>
      </section>

      <section className="px-20 py-12">
        <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal] text-center mb-12">
          Mentors & Leadership
        </h2>

        <div className="grid grid-cols-4 gap-8 mb-12">
          {mentors.map((mentor, index) => (
            <Card
              key={index}
              className="bg-white rounded-[30px] shadow-[0px_4px_4px_#00000040]"
            >
              <CardContent className="p-6">
                <img
                  className="w-full h-[172px] object-cover rounded-t-[30px] mb-4"
                  alt={mentor.name}
                  src={mentor.image}
                />
                <h3 className="[font-family:'Inter',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal] whitespace-nowrap mb-2">
                  {mentor.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                    {mentor.role}
                  </span>
                  {mentor.company && (
                    <>
                      <div className="w-px h-4 bg-gray-300" />
                      <img
                        className="h-6 object-cover"
                        alt="Company"
                        src={mentor.company}
                      />
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <img
            className="w-full h-[299px]"
            alt="Mentor content"
            src="/rectangle-82.png"
          />
          <img
            className="w-full h-[299px] object-cover"
            alt="Mentor content"
            src="/rectangle-83.png"
          />
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            {mentorBenefits.map((benefit, index) => (
              <div
                key={index}
                className="[font-family:'Inter',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal]"
              >
                {benefit}
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {mentorBenefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckIcon className="w-[30px] h-[30px] text-green-500" />
                <span className="[font-family:'Inter',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <img
            className="w-[41px] h-[15px]"
            alt="Arrow left"
            src="/arrow-13.svg"
          />
          <img
            className="w-[41px] h-[15px]"
            alt="Arrow right"
            src="/arrow-10.svg"
          />
        </div>
      </section>

      <section className="px-20 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal]">
            Programs Overview
          </h2>
          <Button
            variant="outline"
            className="border-[#235de5] text-[#235de5] h-[55px] px-8 text-2xl"
          >
            View More
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-8 mb-8">
          {pricingPlans.slice(0, 3).map((plan, index) => (
            <Card
              key={index}
              className={`bg-white rounded-[30px] shadow-[0px_4px_4px_#00000040] ${
                plan.highlighted ? "border-2 border-[#235de5]" : ""
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <img
                    className="w-[35px] h-[35px]"
                    alt="Icon"
                    src={plan.icon}
                  />
                  <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-2xl tracking-[0] leading-[normal]">
                    {plan.name}
                  </h3>
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap mb-4">
                  {plan.tier}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    className="w-[90px] h-6"
                    alt="Rupee"
                    src="/mynaui-rupee-3.svg"
                  />
                  <span className="text-[#03030375] text-xl whitespace-nowrap [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal] line-through">
                    {plan.originalPrice}
                  </span>
                  <Badge className="bg-[#235de5] text-white rounded-[40px]">
                    {plan.discount}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <img
                    className="w-[35px] h-[35px]"
                    alt="Rupee"
                    src="/mynaui-rupee.svg"
                  />
                  <span className="text-[#235de5] text-[32px] whitespace-nowrap [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    {plan.price}
                  </span>
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap mb-6">
                  {plan.billing}
                </div>
                <div className="space-y-4 mb-6">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckIcon className="w-[30px] h-[30px] text-green-500" />
                      <span className="[font-family:'Inter',Helvetica] font-normal text-black text-base tracking-[0] leading-[normal] whitespace-nowrap">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-[#235de5] text-white h-[55px] text-2xl [font-family:'Inter',Helvetica] font-normal">
                  Pay with Stripe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-8">
          {pricingPlans.slice(3, 5).map((plan, index) => (
            <Card
              key={index}
              className={`bg-white rounded-[30px] shadow-[0px_4px_4px_#00000040] ${
                plan.highlighted ? "border-2 border-[#235de5]" : ""
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <img
                    className="w-[35px] h-[35px]"
                    alt="Icon"
                    src={plan.icon}
                  />
                  <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-2xl tracking-[0] leading-[normal]">
                    {plan.name}
                  </h3>
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap mb-4">
                  {plan.tier}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    className="w-[90px] h-6"
                    alt="Rupee"
                    src="/mynaui-rupee-3.svg"
                  />
                  <span className="text-[#03030375] text-xl whitespace-nowrap [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal] line-through">
                    {plan.originalPrice}
                  </span>
                  <Badge className="bg-[#235de5] text-white rounded-[40px]">
                    {plan.discount}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <img
                    className="w-[35px] h-[35px]"
                    alt="Rupee"
                    src="/mynaui-rupee.svg"
                  />
                  <span className="text-[#235de5] text-[32px] whitespace-nowrap [font-family:'Inter',Helvetica] font-normal tracking-[0] leading-[normal]">
                    {plan.price}
                  </span>
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap mb-6">
                  {plan.billing}
                </div>
                <div className="space-y-4 mb-6">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckIcon className="w-[30px] h-[30px] text-green-500" />
                      <span className="[font-family:'Inter',Helvetica] font-normal text-black text-base tracking-[0] leading-[normal] whitespace-nowrap">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-[#235de5] text-white h-[55px] text-2xl [font-family:'Inter',Helvetica] font-normal">
                  Pay with Stripe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>


      <section className="px-20 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-4xl tracking-[0] leading-[normal]">
            FAQ's
          </h2>
          <Button
            variant="outline"
            className="border-[#235de5] text-[#235de5] h-[55px] px-8 text-2xl"
          >
            View More
          </Button>
        </div>

        <FAQSection />
      </section>

      <footer className="bg-white shadow-[0px_4px_4px_#00000040] px-20 py-12">
        <div className="grid grid-cols-4 gap-8 mb-8">
          <div>
            <img
              className="w-[188px] h-[59px] object-cover mb-4"
              alt="Logo"
              src="/screenshot-2026-01-26-095912-3.png"
            />
            <p className="[font-family:'Inter',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-4 mt-4">
              <img
                className="w-[71px] h-[71px] object-cover"
                alt="Social"
                src="/image-10-1.png"
              />
              <img
                className="w-[47px] h-[47px] object-cover"
                alt="Social"
                src="/image-9.png"
              />
              <img
                className="w-[49px] h-[49px] object-cover"
                alt="Social"
                src="/image-8.png"
              />
            </div>
          </div>

          <div>
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-xl tracking-[0] leading-[normal] whitespace-nowrap mb-4">
              Quick Links
            </h3>
            <div className="space-y-2">
              {footerQuickLinks.map((link, index) => (
                <div
                  key={index}
                  className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-xl tracking-[0] leading-[normal] whitespace-nowrap"
                >
                  {link}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-xl tracking-[0] leading-[normal] whitespace-nowrap mb-4">
              Services
            </h3>
            <div className="space-y-2">
              {footerServices.map((service, index) => (
                <div
                  key={index}
                  className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-xl tracking-[0] leading-[normal] whitespace-nowrap"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#235de5] text-xl tracking-[0] leading-[normal] whitespace-nowrap mb-4">
              Legal Links
            </h3>
            <div className="space-y-2">
              {footerLegalLinks.map((link, index) => (
                <div
                  key={index}
                  className="[font-family:'Inter',Helvetica] font-normal text-[#03030375] text-xl tracking-[0] leading-[normal] whitespace-nowrap"
                >
                  {link}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="[font-family:'Inter',Helvetica] font-normal text-black text-[15px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
            © 2026 RoleRaise. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
