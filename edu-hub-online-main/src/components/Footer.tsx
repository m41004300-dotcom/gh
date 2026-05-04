import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-primary mb-4">
              <GraduationCap className="h-6 w-6" />
              MQ it school
            </Link>
            <p className="text-sm text-muted-foreground">
              Zamonaviy ta'lim platformasi. Bilim olish hech qachon bu qadar oson bo'lmagan.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Sahifalar</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">Bosh sahifa</Link>
              <Link to="/courses" className="hover:text-foreground transition-colors">Kurslar</Link>
              <Link to="/about" className="hover:text-foreground transition-colors">Biz haqimizda</Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">Aloqa</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Kurslar</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Web dasturlash</span>
              <span>Mobil ilovalar</span>
              <span>Sun'iy intellekt</span>
              <span>Dizayn</span>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Bog'lanish</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>muhammad@MQ it school.uz</span>
              <span>+998 99 902 48 85</span>
              <span>Toshkent, O'zbekiston</span>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          © 2026 MQ it school. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}
