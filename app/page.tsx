'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Youtube, Twitter, Mail, ArrowRight } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import { Playfair_Display, Inter } from 'next/font/google';

// Fonts configuration
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Fix: Explicitly type these objects as 'Variants' to satisfy TypeScript
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Portfolio() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <main className={`${playfair.variable} ${inter.variable} bg-ade-black min-h-screen text-white overflow-hidden selection:bg-ade-purple selection:text-white`}>
      
      {/* 3D Background */}
      <ParticleBackground />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm bg-black/20">
        <div className="text-2xl font-serif font-bold tracking-tighter">ADE<span className="text-ade-purple">FIKAYO</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
          <a href="#about" className="hover:text-ade-purple transition-colors">About</a>
          <a href="#lifestyle" className="hover:text-ade-purple transition-colors">Lifestyle</a>
          <a href="#contact" className="hover:text-ade-purple transition-colors">Contact</a>
        </div>
        <button className="bg-ade-purple hover:bg-ade-glow px-6 py-2 rounded-full font-medium transition-all text-sm">
          Collab
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden" ref={targetRef}>
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-50"
          >
            <source src="/influence4.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ade-black via-ade-black/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 text-center px-4"
        >
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.5 }}
            className="text-ade-purple uppercase text-sm md:text-lg tracking-[0.5em] mb-4 font-bold"
          >
            Beauty • Lifestyle • Health
          </motion.h2>
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold mb-6"
          >
            AdeFikayo
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-gray-300 max-w-lg mx-auto text-lg leading-relaxed"
          >
            Curating a life of elegance, wellness, and modern beauty. 
            Join the journey to your best self.
          </motion.p>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 md:px-20 relative">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeInUp} className="relative group">
            <div className="absolute -inset-4 bg-ade-purple/30 rounded-full blur-2xl group-hover:bg-ade-purple/50 transition-all duration-500" />
            <div className="relative h-[500px] w-full md:w-[450px] overflow-hidden rounded-t-[10rem] rounded-b-[2rem] mx-auto border border-white/10">
              <Image 
                src="/influence1.jpg" 
                alt="AdeFikayo Portrait" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-8">
            <h3 className="text-4xl md:text-5xl font-serif">
              More Than Just <br />
              <span className="text-ade-purple">Aesthetics</span>
            </h3>
            {/* Fix: Escaped apostrophe */}
            <p className="text-gray-400 leading-loose text-lg">
              Hello, I&apos;m AdeFikayo. I believe beauty starts from within. My platform is dedicated to exploring the intersection of skincare, mental wellness, and luxurious living.
            </p>
            {/* Fix: Escaped apostrophe */}
            <p className="text-gray-400 leading-loose text-lg">
              Whether it&apos;s the latest serum reviews, healthy smoothie recipes, or travel vlogs, I bring authenticity and style to everything I do.
            </p>
            
            <div className="flex gap-12 pt-4">
              <div>
                <h4 className="text-3xl font-bold text-white">150K+</h4>
                <p className="text-ade-purple text-sm uppercase tracking-wider">Followers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">5M+</h4>
                <p className="text-ade-purple text-sm uppercase tracking-wider">Impressions</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* LIFESTYLE / GALLERY SECTION */}
      <section id="lifestyle" className="py-24 bg-ade-dark relative">
        <div className="container mx-auto px-6">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="flex justify-between items-end mb-12"
          >
            <div>
              <span className="text-ade-purple uppercase tracking-widest text-sm font-bold">The Feed</span>
              <h3 className="text-4xl font-serif mt-2">Curated Lifestyle</h3>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-sm hover:text-ade-purple transition-colors">
              View Instagram <ArrowRight size={16} />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-auto md:h-[600px]">
            {/* Large Image 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] md:h-full rounded-2xl overflow-hidden group"
            >
              <Image 
                src="/influence2.jpg" 
                alt="Lifestyle Shot 1" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="border border-white px-6 py-2 rounded-full backdrop-blur-md">Skincare Routine</span>
              </div>
            </motion.div>

            {/* Content Column */}
            <div className="flex flex-col gap-8 h-full">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-[300px] md:h-3/5 rounded-2xl overflow-hidden group"
              >
                <Image 
                  src="/influence2.jpg" 
                  alt="Lifestyle Shot 2" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="border border-white px-6 py-2 rounded-full backdrop-blur-md">Healthy Eats</span>
              </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="h-auto md:h-2/5 bg-gradient-to-br from-ade-purple to-purple-900 rounded-2xl p-8 flex flex-col justify-center relative overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl" />
                <h4 className="text-2xl font-serif mb-2 relative z-10">Brand Partnerships</h4>
                <p className="text-white/80 text-sm relative z-10 mb-4">
                  Promoting products that align with sustainable health and beauty.
                </p>
                <button className="self-start underline underline-offset-4 text-sm font-bold">Work with me</button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 text-center relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-ade-purple/20 blur-[100px] rounded-full -z-10" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto border border-white/10 bg-white/5 backdrop-blur-lg rounded-3xl p-10 md:p-16"
        >
          {/* Fix: Escaped apostrophe */}
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Let&apos;s Create Magic</h2>
          {/* Fix: Escaped apostrophe */}
          <p className="text-gray-400 mb-10">
            Interested in collaboration, sponsorship, or just want to say hi? 
            I&apos;m always looking to connect with like-minded brands.
          </p>

          <div className="flex justify-center gap-6 mb-12">
            {[
              { icon: Instagram, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Youtube, href: "#" },
              { icon: Mail, href: "mailto:hello@adefikayo.com" },
            ].map((Item, index) => (
              <a 
                key={index}
                href={Item.href}
                className="p-4 bg-white/5 hover:bg-ade-purple rounded-full transition-all duration-300 hover:scale-110"
              >
                <Item.icon size={24} />
              </a>
            ))}
          </div>

          <form className="space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Name" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:border-ade-purple focus:outline-none transition-colors" />
              <input type="email" placeholder="Email" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:border-ade-purple focus:outline-none transition-colors" />
            </div>
            <textarea rows={4} placeholder="Message" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:border-ade-purple focus:outline-none transition-colors"></textarea>
            <button className="w-full bg-white text-ade-black font-bold py-4 rounded-lg hover:bg-ade-purple hover:text-white transition-all duration-300">
              Send Message
            </button>
          </form>
        </motion.div>

        <footer className="mt-20 text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} AdeFikayo. All rights reserved.
        </footer>
      </section>
    </main>
  );
}