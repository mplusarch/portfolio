// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold mb-2">M PLUS ARCH</h4>
          <p className="text-sm">
            Full-service architecture, master planning, project management
            consultancy. Based in New Delhi and Ghaziabad. :contentReference[oaicite:13]
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Contact</h4>
          <p className="text-sm">
            S-06, Second Floor, Ashirvad Complex, Sector-53, Noida<br />
            Mobile: +91-8076984964, +91-9999102478<br />
            Email: ar_manojverma@yahoo.co.in :contentReference[oaicite:14]
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Policy & Vision</h4>
          <p className="text-sm">
            Emphasis on green architecture, environmental responsibility, and
            client delight through quality systems per ISO 9001:2008. :contentReference[oaicite:15]
          </p>
        </div>
      </div>
      <div className="text-center mt-8 text-xs">
        © {new Date().getFullYear()} M PLUS ARCH. All rights reserved.
      </div>
    </footer>
  );
}
