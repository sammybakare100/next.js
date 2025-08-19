import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code, Palette, Zap, Users } from "lucide-react";

const About = () => {
  const skills = [
    { name: "JavaScript/TypeScript", level: 95 },
    { name: "React & Next.js", level: 90 },
    { name: "Node.js & Express", level: 85 },
    { name: "Python & Django", level: 80 },
    { name: "PostgreSQL & MongoDB", level: 85 },
    { name: "AWS & Docker", level: 75 },
  ];

  const strengths = [
    {
      icon: Code,
      title: "Technical Excellence",
      description: "Strong foundation in modern web technologies with a focus on clean, maintainable code."
    },
    {
      icon: Palette,
      title: "Design Sense",
      description: "Keen eye for UI/UX design, creating interfaces that are both beautiful and functional."
    },
    {
      icon: Zap,
      title: "Performance Focus",
      description: "Obsessed with optimization, ensuring fast load times and smooth user experiences."
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Excellent communication skills and experience working in collaborative environments."
    }
  ];

  return (
    <div className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              About <span className="bg-text-gradient bg-clip-text text-transparent">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate developer with 5+ years of experience building scalable web applications
            </p>
          </div>

          {/* Bio Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">My Journey</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I started my journey in web development during college, fascinated by the power 
                  of code to bring ideas to life. What began as curiosity has evolved into a 
                  career dedicated to crafting exceptional digital experiences.
                </p>
                <p>
                  Over the years, I've worked with startups and established companies, helping 
                  them build robust applications that serve millions of users. I'm particularly 
                  passionate about the intersection of design and technology.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing 
                  to open source projects, or sharing knowledge through technical writing and 
                  mentoring.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-card">
                <img 
                  src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=500&h=500&fit=crop" 
                  alt="Working on code" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center">Technical Skills</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Strengths Section */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center">What I Bring</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {strengths.map((strength) => (
                <Card key={strength.title} className="bg-card-gradient border-border hover:shadow-card transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <strength.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{strength.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {strength.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;