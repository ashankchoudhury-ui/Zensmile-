import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: '5.0 Star Rating',
      description: '717+ verified reviews from happy patients.',
    },
    {
      title: 'Expert Specialists',
      description: 'Skilled, experienced team of dental professionals.',
    },
    {
      title: 'Advanced Technology',
      description: 'Modern dental equipment for precise treatments.',
    },
    {
      title: 'Hygienic Environment',
      description: 'Strict adherence to international sterilization standards.',
    },
    {
      title: 'Comfort-Focused',
      description: 'Painless, stress-free experience tailored to you.',
    },
    {
      title: 'International Patients',
      description: 'Welcome patients from around the world.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-wider uppercase mb-3">Why Choose ZenSmile</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl mb-6">
              Experience the Difference in Dental Care
            </p>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              At ZenSmile Dental Clinic, we combine advanced technology with compassionate care to provide you with the best possible dental experience. Our focus is on your comfort and long-term oral health.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{reason.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img
                src="https://picsum.photos/seed/dental-care/800/800"
                alt="ZenSmile Dental Care"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                      <span className="font-bold text-xl">10+</span>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900">Years of Excellence</p>
                      <p className="text-sm text-slate-500 font-medium">Serving the Colaba community</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
