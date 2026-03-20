import { Phone, MessageCircle, Mail, MapPin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 lg:py-24 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                Z
              </div>
              <div>
                <h2 className="text-xl font-bold text-white leading-tight">ZenSmile</h2>
                <p className="text-xs text-blue-400 font-medium tracking-wider uppercase">Dental Clinic</p>
              </div>
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Where Comfort Meets Care. Premium dental care in Colaba, Mumbai.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#reviews" className="hover:text-blue-400 transition-colors">Patient Reviews</a></li>
              <li><a href="#appointment" className="hover:text-blue-400 transition-colors">Book Appointment</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact & Location</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Our Services</h3>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Dental Implants</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Root Canal Treatment</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Teeth Whitening</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Smile Makeovers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">Shop no.9, Besides Jain Temple, Pestonji Street, near Nariman House, Apollo Bandar, Colaba, Mumbai 400005</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <a href="tel:+918208510630" className="hover:text-blue-400 transition-colors">+91 82085 10630</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <a href="https://wa.me/918208510630" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">WhatsApp Us</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <a href="mailto:info@zensmiledentalclinic.com" className="hover:text-blue-400 transition-colors">info@zensmiledentalclinic.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2025 ZenSmile Dental Clinic. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> Colaba, Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}
