import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, Award, TrendingUp, Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";
import heroImage from "@/assets/hero-education.jpg";

const stats = [
  { icon: BookOpen, value: "150+", label: "Kurslar" },
  { icon: Users, value: "10,000+", label: "O'quvchilar" },
  { icon: Award, value: "50+", label: "Sertifikatlar" },
  { icon: TrendingUp, value: "95%", label: "Muvaffaqiyat" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-10" />
        <div className="container mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Bilim olish <span className="text-primary">kelajakka</span> sarmoya
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Eng yaxshi mutaxassislardan onlayn kurslar orqali yangi ko'nikmalar o'rganing. 
                Istalgan vaqtda, istalgan joyda ta'lim oling.
              </p>
              <div className="flex flex-wrap gap-4">
                
               
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden card-elevated">
                <img src="/rasm.png" alt="Online ta'lim platformasi" width={1920} height={1080} className="w-full h-auto" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="font-display text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Mashhur kurslar</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Eng ko'p tanlanayotgan va yuqori baholangan kurslarimiz bilan tanishing
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course, i) => (
              <motion.div
                key={course.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/courses">
              <Button variant="outline" size="lg" className="gap-2">
                Barcha kurslar <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Bugun o'rganishni boshlang!
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Minglab o'quvchilarga qo'shiling va kelajakdagi kasbingizni bugun boshlang
            </p>
            <Link to="/dashboard">
              <Button size="lg" variant="secondary" className="gap-2">
                Bepul ro'yxatdan o'tish <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
