import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Car, 
  User, 
  BookOpen, 
  Calendar, 
  Trophy, 
  Clock,
  LogOut,
  Download,
  Star
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Profile {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  date_of_birth: string;
  address: string;
  permit_number: string;
}

interface Enrollment {
  id: string;
  course_id: string;
  enrollment_date: string;
  status: string;
  courses: {
    name: string;
    description: string;
    total_classroom_hours: number;
    total_driving_hours: number;
    price: number;
  };
}

interface ProgressData {
  classroom_hours_completed: number;
  driving_hours_completed: number;
  skills_mastered: string[];
  areas_for_improvement: string[];
}

interface Lesson {
  id: string;
  lesson_type: string;
  scheduled_date: string;
  duration_minutes: number;
  status: string;
  pickup_location: string;
  notes: string;
}

const StudentPortal = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [progress, setProgress] = useState<ProgressData[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      await fetchUserData(session.user.id);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchUserData = async (userId: string) => {
    try {
      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      // Fetch enrollments with course details  
      const { data: enrollmentData } = await supabase
        .from('student_enrollments')
        .select(`
          *,
          courses (
            name,
            description,
            total_classroom_hours,
            total_driving_hours,
            price
          )
        `)
        .eq('student_id', userId);

      // Fetch progress
      const { data: progressData } = await supabase
        .from('progress_tracking')
        .select('*')
        .eq('student_id', userId);

      // Fetch lessons
      const { data: lessonData } = await supabase
        .from('lessons')
        .select('*')
        .eq('student_id', userId)
        .order('scheduled_date', { ascending: true });

      setProfile(profileData);
      setEnrollments(enrollmentData || []);
      setProgress(progressData || []);
      setLessons(lessonData || []);
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast({
        title: "Error",
        description: "Failed to load your data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out.",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <Car className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading your portal...</p>
        </div>
      </div>
    );
  }

  const currentEnrollment = enrollments[0];
  const currentProgress = progress[0];
  const upcomingLessons = lessons.filter(lesson => lesson.status === 'scheduled').slice(0, 3);

  const classroomProgress = currentProgress && currentEnrollment ? 
    (currentProgress.classroom_hours_completed / currentEnrollment.courses.total_classroom_hours) * 100 : 0;
  
  const drivingProgress = currentProgress && currentEnrollment ? 
    (currentProgress.driving_hours_completed / currentEnrollment.courses.total_driving_hours) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="bg-background/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Car className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Student Portal</h1>
                <p className="text-muted-foreground">
                  Welcome back, {profile?.first_name} {profile?.last_name}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Current Course</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {currentEnrollment?.courses.name || "No Active Course"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {currentEnrollment ? `Enrolled ${new Date(currentEnrollment.enrollment_date).toLocaleDateString()}` : ""}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Next Lesson</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {upcomingLessons.length > 0 
                      ? new Date(upcomingLessons[0].scheduled_date).toLocaleDateString()
                      : "No Scheduled"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {upcomingLessons.length > 0 
                      ? upcomingLessons[0].lesson_type.replace('_', ' ')
                      : "Schedule your next lesson"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {currentProgress ? 
                      currentProgress.classroom_hours_completed + currentProgress.driving_hours_completed : 0}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Hours completed
                  </p>
                </CardContent>
              </Card>
            </div>

            {currentProgress && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Classroom Progress</CardTitle>
                    <CardDescription>
                      {currentProgress.classroom_hours_completed} of {currentEnrollment?.courses.total_classroom_hours} hours completed
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Progress value={classroomProgress} className="h-2" />
                    <p className="text-sm text-muted-foreground mt-2">
                      {Math.round(classroomProgress)}% complete
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Driving Progress</CardTitle>
                    <CardDescription>
                      {currentProgress.driving_hours_completed} of {currentEnrollment?.courses.total_driving_hours} hours completed
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Progress value={drivingProgress} className="h-2" />
                    <p className="text-sm text-muted-foreground mt-2">
                      {Math.round(drivingProgress)}% complete
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            {currentProgress ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Trophy className="h-5 w-5 mr-2 text-primary" />
                      Skills Mastered
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {currentProgress.skills_mastered?.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          <Star className="h-3 w-3 mr-1" />
                          {skill}
                        </Badge>
                      )) || <p className="text-muted-foreground">No skills recorded yet</p>}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Areas for Improvement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {currentProgress.areas_for_improvement?.map((area, index) => (
                        <div key={index} className="p-2 bg-muted rounded-lg">
                          {area}
                        </div>
                      )) || <p className="text-muted-foreground">Great job! No areas for improvement noted.</p>}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Progress Tracking</CardTitle>
                  <CardDescription>Your progress will appear here once you start your course</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Enroll in a course to start tracking your progress.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="lessons" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Lessons</CardTitle>
                <CardDescription>Your scheduled driving lessons</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingLessons.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingLessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">
                            {lesson.lesson_type.replace('_', ' ').toUpperCase()}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(lesson.scheduled_date).toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Duration: {lesson.duration_minutes} minutes
                          </p>
                          {lesson.pickup_location && (
                            <p className="text-sm text-muted-foreground">
                              Pickup: {lesson.pickup_location}
                            </p>
                          )}
                        </div>
                        <Badge>{lesson.status}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No upcoming lessons scheduled.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Study Materials</CardTitle>
                  <CardDescription>Download essential driving resources</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    PA Driver's Manual
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Practice Test Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Road Signs Reference
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Links</CardTitle>
                  <CardDescription>Useful resources and information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    PennDOT Official Website
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Schedule Road Test
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    DMV Locations
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Profile Information
                </CardTitle>
                <CardDescription>Your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                {profile ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Name</Label>
                      <p className="text-foreground">{profile.first_name} {profile.last_name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Phone</Label>
                      <p className="text-foreground">{profile.phone || "Not provided"}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                      <p className="text-foreground">
                        {profile.date_of_birth 
                          ? new Date(profile.date_of_birth).toLocaleDateString()
                          : "Not provided"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Permit Number</Label>
                      <p className="text-foreground">{profile.permit_number || "Not provided"}</p>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-sm font-medium text-muted-foreground">Address</Label>
                      <p className="text-foreground">{profile.address || "Not provided"}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Loading profile information...</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentPortal;