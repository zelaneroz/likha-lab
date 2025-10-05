"use client";
import { motion } from "framer-motion";
import { Typewriter } from "motion-plus/react"

export default function About() {
  return (
    <section
      id="about"
      className="flex flex-col items-start justify-center h-screen px-8 md:px-40 bg-white text-gray-900 font-istok"
      style={{ fontFamily: "var(--font-cardo), serif", fontStyle: "italic" }}
    >
<motion.p
  className="max-w-7xl text-3xl md:text-4xl leading-relaxed mb-8"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  Likha Labs began as an idea from the small, resilient islands of <strong>Dinagat</strong>, a
  place where people have always learned to create with what they have. Inspired
  by that spirit of resourcefulness, we’re building a space where creativity and
  innovation can grow together, one student and one project at a time.
  <br /><br />
  <strong>“Likha”</strong> means <em>to create</em> in Filipino—a reminder that
  imagination and impact can start anywhere. Likha Labs is just beginning, but
  our hope is simple: to make creation part of everyday life and empower a
  generation to build something lasting for their communities.
</motion.p>



    </section>
  );
}
