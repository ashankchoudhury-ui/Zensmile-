import { motion } from 'motion/react';
import { MapPin, Clock, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 tracking-wider uppercase mb-3">Location & Hours</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Visit Us in Colaba
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Address</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Shop no.9, Besides Jain Temple<br />
                    Pestonji Street, near Nariman House<br />
                    Apollo Bandar, Colaba<br />
                    Mumbai, Maharashtra 400005
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=ZenSmile+Dental+Clinic+Colaba+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-sm shadow-blue-600/20"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Business Hours</h3>
                  <ul className="space-y-3">
                    <li className="flex justify-between items-center text-slate-600">
                      <span className="font-medium">Monday - Sunday</span>
                      <span className="font-bold text-slate-900">Open Daily</span>
                    </li>
                    <li className="flex justify-between items-center text-slate-600 pt-3 border-t border-slate-200">
                      <span className="font-medium">Closing Time</span>
                      <span className="font-bold text-slate-900">10:00 PM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 h-[500px] lg:h-full min-h-[500px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative"
          >
            {/* Placeholder for Google Maps iframe */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.218563363403!2d72.82914131537987!3d18.91961998717772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0d5bcd%3A0x8b8b8b8b8b8b8b8b!2sColaba%2C%20Mumbai%2C%20Maharashtra%20400005!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
