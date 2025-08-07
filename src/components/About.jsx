import React from "react";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gray-50 text-gray-800 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">About Us</h2>
        <p className="text-lg max-w-3xl mx-auto mb-8">
          At <span className="font-semibold">M PLUS ARCH</span>, we believe architecture is more than just design—it's about creating spaces that inspire, connect, and endure. With a passion for innovation and a commitment to excellence, our team blends creativity with functionality to deliver projects that stand the test of time.
        </p>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p>
              To craft architectural experiences that elevate everyday life, combining aesthetics, sustainability, and purpose.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p>
              To be a leading force in modern architecture, shaping environments that reflect culture, innovation, and human connection.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Values</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Integrity & Transparency</li>
              <li>Design Excellence</li>
              <li>Client-Centric Approach</li>
              <li>Environmental Responsibility</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
