import { Code, Database, Brain, Palette, Server, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Skills = () => {
  const primarySkills = [
    { name: "JavaScript", level: 90, color: "bg-yellow-500" },
    { name: "React", level: 85, color: "bg-blue-500" },
    { name: "Node.js", level: 80, color: "bg-green-500" },
    { name: "MongoDB", level: 75, color: "bg-green-600" },
    { name: "MySQL", level: 80, color: "bg-blue-600" },
    { name: "Python", level: 85, color: "bg-blue-400" },
    { name: "HTML/CSS", level: 95, color: "bg-orange-500" },
    { name: "SQL", level: 80, color: "bg-purple-500" }
  ];

  const expertise = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Full-Stack Development",
      description: "End-to-end web application development using MERN stack",
      skills: ["React", "Node.js", "Express", "MongoDB"]
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Frontend Development",
      description: "Creating responsive, interactive user interfaces",
      skills: ["React", "CSS3", "Tailwind", "JavaScript"]
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "Backend Development",
      description: "Building robust APIs and server-side applications",
      skills: ["Node.js", "Express", "MongoDB", "MySQL"]
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Machine Learning",
      description: "Developing intelligent solutions and predictive models",
      skills: ["Python", "TensorFlow", "Data Analysis", "AI"]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
            Skills & <span className="bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Primary Skills */}
          <div className="space-y-6 animate-slide-in-left">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <Code className="h-6 w-6 text-primary" />
              Technical Skills
            </h3>
            
            <div className="space-y-4">
              {primarySkills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Areas of Expertise */}
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <Database className="h-6 w-6 text-primary" />
              Areas of Expertise
            </h3>
            
            <div className="space-y-4">
              {expertise.map((area, index) => (
                <Card key={index} className="hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-primary mt-1">
                        {area.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-2">{area.title}</h4>
                        <p className="text-muted-foreground mb-4">{area.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {area.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Skills Cloud */}
        <div className="mt-16 text-center animate-fade-in">
          <h3 className="text-xl font-semibold mb-8">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Git", "GitHub", "VS Code","My SQL Workbench",
              "REST APIs", "Responsive Design", "Problem Solving", 
              "Team Collaboration", "Testing", "Deployment"
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-card border rounded-lg text-sm font-medium hover-lift"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;