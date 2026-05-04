import { motion } from "framer-motion";
import { Target, Eye, Heart, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const values = [
  { icon: Target, title: "Maqsad", desc: "Har bir o'quvchiga sifatli va zamonaviy ta'lim berish" },
  { icon: Eye, title: "Viziya", desc: "O'zbekistonda raqamli ta'limning yetakchi platformasi bo'lish" },
  { icon: Heart, title: "Qadriyat", desc: "Bilim ulashish va hamjamiyat yaratishga sodiqlik" },
];

const features = [
  "150+ professional darajadagi kurslar",
  "Tajribali va malakali o'qituvchilar",
  "Amaliy loyihalar va real tajriba",
  "Sertifikat olish imkoniyati",
  "24/7 qo'llab-quvvatlash xizmati",
  "Hamyonbop narxlar va chegirmalar",
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="hero-gradient py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Biz haqimizda
            </h1>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              MQ it school — zamonaviy onlayn ta'lim platformasi
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Bizning missiyamiz</h2>
                <p className="text-muted-foreground text-lg">
                  Biz har bir insonga sifatli ta'lim olish imkoniyatini yaratish uchun ishlaymiz. 
                  Zamonaviy texnologiyalar va tajribali mutaxassislar yordamida o'quvchilarimizga 
                  eng yaxshi bilim va ko'nikmalarni taqdim etamiz.
                </p>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-8 rounded-xl bg-card border border-border card-elevated"
                >
                  <v.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="font-display font-semibold text-xl mb-2">{v.title}</h3>
                  <p className="text-muted-foreground">{v.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="max-w-2xl mx-auto">
              <h2 className="font-display text-2xl font-bold text-center mb-8">Nima uchun bizni tanlashadi?</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3"
                  >
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm">{f}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
