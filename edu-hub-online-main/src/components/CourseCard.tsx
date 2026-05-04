import { Clock, Users, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export interface CourseData {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  price: string;
  category: string;
  image: string;
  level: string;
}

export function CourseCard({ course }: { course: CourseData }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-xl overflow-hidden bg-card border border-border card-elevated"
    >
      <div className="aspect-video bg-muted overflow-hidden">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs">{course.category}</Badge>
          <Badge variant="outline" className="text-xs">{course.level}</Badge>
        </div>
        <h3 className="font-display font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>
        <p className="text-sm text-muted-foreground mb-4">{course.instructor}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{course.duration}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{course.students}</span>
          <span className="flex items-center gap-1 text-accent"><Star className="h-3.5 w-3.5 fill-current" />{course.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-display font-bold text-lg text-primary">{course.price}</span>
          <Button size="sm">Batafsil</Button>
        </div>
      </div>
    </motion.div>
  );
}
