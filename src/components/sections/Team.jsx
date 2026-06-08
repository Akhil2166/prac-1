import { motion } from 'framer-motion';
import { Award, GraduationCap, Heart } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const team = [
  {
    name: 'Dr. Sarah Chen, DDS',
    role: 'Founder & Lead Cosmetic Dentist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=faces',
    credentials: 'NYU College of Dentistry • AACD Fellow',
    funFact: 'Speaks 4 languages and does pottery on weekends',
    specialties: ['Veneers', 'Smile Design', 'Invisalign'],
  },
  {
    name: 'Dr. James Miller, DMD',
    role: 'Chief of Orthodontics',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=faces',
    credentials: 'Columbia University • Board Certified Orthodontist',
    funFact: 'Marathon runner with 12 finishes worldwide',
    specialties: ['Invisalign', 'Braces', 'TMJ'],
  },
  {
    name: 'Dr. Priya Patel, DDS, MS',
    role: 'Implant Specialist & Surgeon',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=faces',
    credentials: 'Harvard School of Dental Medicine • Diplomate ABOI',
    funFact: 'Passionate home chef specializing in fusion cuisine',
    specialties: ['Implants', 'Bone Grafting', 'Full Arch'],
  },
  {
    name: 'Dr. Michael Torres, DDS',
    role: 'Endodontist & Pain Specialist',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=faces',
    credentials: 'UPenn • Microscope-Enhanced Endodontics',
    funFact: 'Jazz guitarist who performs at local venues',
    specialties: ['Root Canal', 'Retreatment', 'Microsurgery'],
  },
];

export default function Team() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="team" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Meet the Experts
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Our <span className="gradient-text">World-Class</span> Team
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each doctor brings decades of specialized training and a genuine passion for creating beautiful smiles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group text-center"
            >
              <div className="relative mb-5 mx-auto w-48 h-48">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl" />
                <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl group-hover:shadow-emerald-500/20 transition-all duration-500 group-hover:scale-105">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <h3 className="text-lg font-bold">{member.name}</h3>
              <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-2">{member.role}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-3">
                <GraduationCap className="w-3 h-3" />
                <span>{member.credentials}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-1 mb-3">
                {member.specialties.map((s) => (
                  <span key={s} className="text-[10px] font-medium bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground italic flex items-center justify-center gap-1">
                <Heart className="w-3 h-3 text-rose-400" /> {member.funFact}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
