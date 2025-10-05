"use client";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function End() {
  return (
    <>
      {/* === Ending Section: Get Involved === */}
      <section id="footer" className="py-24 px-8 md:px-24 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2
            className="text-5xl md:text-6xl font-semibold mb-8"
            style={{ fontFamily: "var(--font-cardo), serif" }}
          >
            Get Involved
          </h2>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
            Likha Labs is growing, and we’re building a network of people who
            believe in our mission — to make creativity, innovation, and hands-on
            learning accessible to every student.
          </p>

          {/* Get Involved Grid */}
          <div className="grid md:grid-cols-3 gap-10 text-left max-w-6xl mx-auto">
            {/* Donor */}
            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500 transition-all">
              <h3
                className="text-2xl font-semibold mb-4 text-white"
                style={{ fontFamily: "var(--font-cardo), serif" }}
              >
                As a Donor
              </h3>
              <p className="text-gray-400">
                Contribute to the development of the makerspace and its programs
                through financial support, resource donations, or partnerships.
                Your support helps provide tools, materials, and opportunities
                for students across rural communities.
              </p>
            </div>

            {/* Mentor / Advisor */}
            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500 transition-all">
              <h3
                className="text-2xl font-semibold mb-4 text-white"
                style={{ fontFamily: "var(--font-cardo), serif" }}
              >
                As a Mentor or Advisor
              </h3>
              <p className="text-gray-400">
                Share your expertise in STEM, design, entrepreneurship, or
                education. Guide student projects, lead workshops, or help shape
                our training curriculum for local teachers and innovators.
              </p>
            </div>

            {/* Partner / Collaborator */}
            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500 transition-all">
              <h3
                className="text-2xl font-semibold mb-4 text-white"
                style={{ fontFamily: "var(--font-cardo), serif" }}
              >
                As a Partner
              </h3>
              <p className="text-gray-400">
                Work with us to launch new programs, host community events, or
                co-design creative projects that bring innovation to classrooms
                and local communities. Together, we can build sustainable change.
              </p>
            </div>
          </div>

          {/* Contact Info + Socials */}
          <div className="mt-16 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            <p>To collaborate, volunteer, or learn more about Likha Labs, contact:</p>
            <p className="text-white mt-4 text-xl font-medium">
              Zelan Eroz Espanto
            </p>
            <p className="text-gray-300 mb-6">
              <a
                href="mailto:zeespanto@gmail.com"
                className="hover:underline text-gray-300"
              >
                zeespanto@gmail.com
              </a>
            </p>

            {/* Social Media Links */}
            <div className="flex justify-center gap-6 text-2xl text-gray-500">
              <a
                href="https://www.facebook.com/zelan.espanto/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/zelaneroz/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="https://x.com/zelaneroz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-400 transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.linkedin.com/in/zelanespanto/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* === Footer === */}
      <footer className="py-8 px-6 bg-black text-gray-500 border-t border-gray-800 text-center text-sm">
        <p>
          &copy; {new Date().getFullYear()} Likha Labs. Built with purpose for
          the next generation of makers.
        </p>
      </footer>
    </>
  );
}
