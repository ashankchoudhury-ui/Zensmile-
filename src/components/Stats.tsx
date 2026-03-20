import { motion } from 'motion/react';
import { Users, Star, Stethoscope, Globe } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      id: 1,
      name: 'Happy Patients',
      value: '717+',
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      id: 2,
      name: 'Star Rating',
      value: '5.0',
      icon: Star,
      color: 'text-amber-500',
      bg: 'bg-amber-100',
    },
    {
      id: 3,
      name: 'Expert Specialists',
      value: '10+',
      icon: Stethoscope,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      id: 4,
      name: 'International Patients',
      value: 'Welcome',
      icon: Globe,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100',
    },
  ];

  return (
    <section className="py-12 bg-white relative z-20 -mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 lg:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-slate-100">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col items-center text-center ${index !== 0 ? 'pl-8 md:pl-12' : ''}`}
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <dd className="text-3xl font-bold tracking-tight text-slate-900 mb-1">
                  {stat.value}
                </dd>
                <dt className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                  {stat.name}
                </dt>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
