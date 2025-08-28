import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Testimonial {
  id: string;
  student_name: string;
  rating: number;
  review_text: string;
  course_completed: string;
  created_at: string;
}

const TestimonialsList = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(6);

      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="p-6 animate-pulse">
            <div className="flex items-center mb-4">
              <div className="h-4 w-20 bg-muted rounded"></div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-3 bg-muted rounded w-1/3"></div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-accent text-accent" />
            ))}
          </div>
          <blockquote className="text-muted-foreground mb-4">
            "{testimonial.review_text}"
          </blockquote>
          <div className="border-t pt-4">
            <div className="font-semibold text-foreground">{testimonial.student_name}</div>
            <div className="text-xs text-primary font-medium">{testimonial.course_completed}</div>
            <div className="text-xs text-muted-foreground">
              {new Date(testimonial.created_at).toLocaleDateString()}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default TestimonialsList;