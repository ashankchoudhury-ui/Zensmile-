import { motion } from 'motion/react';
import { Shield, Sparkles, Activity, Smile, Heart, Stethoscope, AlertCircle, CheckCircle } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Dental Implants',
      description: 'Permanent solution for missing teeth',
      icon: Shield,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'Root Canal Treatment',
      description: 'Pain-free, expert care',
      icon: Activity,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile',
      icon: Sparkles,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      title: 'Teeth Whitening',
      description: 'Safe, effective, fast results',
      icon: Smile,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      title: 'Smile Makeovers',
      description: 'Complete smile transformation',
      icon: Heart,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
    },
    {
      title: 'Preventive Care',
      description: 'Keep your smile healthy',
      icon: CheckCircle,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
    },
    {
      title: 'General Dentistry',
      description: 'Routine cleanings and checkups',
      icon: Stethoscope,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
    {
      title: 'Emergency Care',
      description: 'Quick relief when you need it',
      icon: AlertCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 tracking-wider uppercase mb-3">Our Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Comprehensive Dental Care
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            From routine checkups to advanced procedures, we offer a full range of dental services to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
