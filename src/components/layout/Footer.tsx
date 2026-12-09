import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F5F0ED] text-[#1D1510] border-t border-[#DBD7D4] pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block group">
              <div className="relative w-72 h-24 sm:w-96 sm:h-32 flex items-center justify-start transition-transform group-hover:scale-[1.02]">
                <Image 
                  src="/images/logo.png" 
                  alt="Ashma India"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-[#716B67] text-sm leading-relaxed max-w-xs">
              Providing advanced water purification, commercial RO systems, and industrial water treatment solutions across India.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-[#DBD7D4] bg-white flex items-center justify-center text-[#1D1510] hover:border-[#FF6300] hover:text-[#FF6300] hover:bg-[#FFF0E6] transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a 
                href="#" 
                aria-label="Twitter"
                className="w-10 h-10 rounded-full border border-[#DBD7D4] bg-white flex items-center justify-center text-[#1D1510] hover:border-[#FF6300] hover:text-[#FF6300] hover:bg-[#FFF0E6] transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a 
                href="#" 
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#DBD7D4] bg-white flex items-center justify-center text-[#1D1510] hover:border-[#FF6300] hover:text-[#FF6300] hover:bg-[#FFF0E6] transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a 
                href="#" 
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-[#DBD7D4] bg-white flex items-center justify-center text-[#1D1510] hover:border-[#FF6300] hover:text-[#FF6300] hover:bg-[#FFF0E6] transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#FF6300] mb-6">Quick Links</h4>
            <ul className="space-y-3.5">
              <li>
                <Link href="/about" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Our Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Brands We Deal In</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Services */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#FF6300] mb-6">Products & Services</h4>
            <ul className="space-y-3.5">
              <li>
                <Link href="/products/ro-purifiers" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>RO Water Purifiers</span>
                </Link>
              </li>
              <li>
                <Link href="/products/commercial-ro" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Industrial RO Plants</span>
                </Link>
              </li>
              <li>
                <Link href="/products/chimneys" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Kitchen Chimneys</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Repair & Maintenance</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#716B67] hover:text-[#FF6300] transition-colors text-sm flex items-center gap-1.5 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6300] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>AMC Services</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#FF6300] mb-6">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#716B67] text-sm leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FF6300] shrink-0 mt-1" />
                <span>Sweet Home Building, 26, Bankim Chandra Road,<br />Hakimpara, Siliguri-734001</span>
              </li>
              <li className="flex items-center gap-3 text-[#716B67] text-sm">
                <Phone className="w-4 h-4 text-[#FF6300] shrink-0" />
                <a href="tel:+918101663132" className="hover:text-[#FF6300] transition-colors font-medium">+91 8101663132</a>
              </li>
              <li className="flex items-center gap-3 text-[#716B67] text-sm">
                <Mail className="w-4 h-4 text-[#FF6300] shrink-0" />
                <a href="mailto:swagataenterprise08@gmail.com" className="hover:text-[#FF6300] transition-colors font-medium truncate">swagataenterprise08@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#DBD7D4] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-[#716B67]">
            © {new Date().getFullYear()} Swagata Enterprise (Ashma India). All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-[#716B67] hover:text-[#FF6300] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-[#716B67] hover:text-[#FF6300] transition-colors">Terms of Service</Link>
          </div>
        </div>

        {/* Blinkable Attribution */}
        <div className="mt-8 pt-6 border-t border-[#DBD7D4]/40 flex justify-center items-center">
          <a
            href="https://www.digitaldictionarysiliguri.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#FFF0E6] border border-[#DBD7D4] hover:border-[#FF6300] transition-all duration-300 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF6300] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6300] group-hover:text-[#E05500] animate-blink">
              Designed by Digital Dictionary Siliguri
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
