import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, Award, TrendingUp, User, LogOut, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

const enrolledCourses = [
  { id: 1, title: "React.js asoslari", progress: 65, lessons: 40, completed: 26, instructor: "Sardor Rahimov" },
  { id: 2, title: "Python dasturlash tili", progress: 30, lessons: 60, completed: 18, instructor: "Nodira Karimova" },
  { id: 3, title: "UI/UX dizayn", progress: 90, lessons: 35, completed: 31, instructor: "Aziza Murodova" },
];

const stats = [
  { icon: BookOpen, label: "Kurslar", value: "3" },
  { icon: Clock, label: "Soatlar", value: "42" },
  { icon: Award, label: "Sertifikatlar", value: "1" },
  { icon: TrendingUp, label: "O'rtacha ball", value: "87%" },
];

export default function Dashboard() {
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [isRegister, setIsRegister] = useState(false);
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    toast({ title: "Xush kelibsiz!", description: "Tizimga muvaffaqiyatli kirdingiz." });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    toast({ title: "Tabriklaymiz!", description: "Ro'yxatdan muvaffaqiyatli o'tdingiz." });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md mx-4 p-8 rounded-xl bg-card border border-border card-elevated"
          >
            <div className="text-center mb-6">
              <User className="h-12 w-12 mx-auto mb-3 text-primary" />
              <h1 className="font-display text-2xl font-bold">
                {isRegister ? "Ro'yxatdan o'tish" : "Tizimga kirish"}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {isRegister ? "Yangi hisob yarating" : "Hisobingizga kiring"}
              </p>
            </div>

            {isRegister ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <Label htmlFor="reg-name">Ism</Label>
                  <Input id="reg-name" value={registerForm.name} onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="reg-email">Email</Label>
                  <Input id="reg-email" type="email" value={registerForm.email} onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="reg-password">Parol</Label>
                  <Input id="reg-password" type="password" value={registerForm.password} onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} required />
                </div>
                <Button type="submit" className="w-full">Ro'yxatdan o'tish</Button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="login-password">Parol</Label>
                  <Input id="login-password" type="password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} required />
                </div>
                <Button type="submit" className="w-full">Kirish</Button>
              </form>
            )}

            <div className="text-center mt-4">
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-sm text-primary hover:underline"
              >
                {isRegister ? "Hisobingiz bormi? Kirish" : "Hisobingiz yo'qmi? Ro'yxatdan o'ting"}
              </button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Shaxsiy kabinet</h1>
              <p className="text-muted-foreground">Xush kelibsiz! O'qishingizni davom ettiring.</p>
            </div>
            <Button variant="outline" onClick={() => setIsLoggedIn(false)} className="gap-2">
              <LogOut className="h-4 w-4" /> Chiqish
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="p-5 rounded-xl bg-card border border-border card-elevated text-center">
                <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-display text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="courses">
            <TabsList className="mb-6">
              <TabsTrigger value="courses">Mening kurslarim</TabsTrigger>
              <TabsTrigger value="profile">Profil</TabsTrigger>
            </TabsList>

            <TabsContent value="courses">
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-xl bg-card border border-border card-elevated"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-lg">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <Progress value={course.progress} className="flex-1 h-2" />
                          <span className="text-sm font-medium text-primary">{course.progress}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          {course.completed}/{course.lessons} dars bajarildi
                        </p>
                      </div>
                      <Button size="sm">Davom ettirish</Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="profile">
              <div className="max-w-lg p-6 rounded-xl bg-card border border-border card-elevated">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">Foydalanuvchi</h3>
                    <p className="text-sm text-muted-foreground">m41004300@gmail.com</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label>Ism</Label>
                    <Input defaultValue="Foydalanuvchi" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input defaultValue="m41004300@gmail
                    
                    
                    
                    
                    
                    
                    .com" />
                  </div>
                  <Button className="gap-2"><Settings className="h-4 w-4" /> Saqlash</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
