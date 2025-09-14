import { Calendar, MapPin, GraduationCap, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const About = () => {
  const education = [
    {
      degree: "B.Tech Computer Science & Engineering",
      institution: "VIT-AP University",
      period: "2022 - 2026",
      status: "Pursuing",
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      degree: "Higher Secondary Education",
      institution: "Sarada Junior College",
      period: "2020 - 2022",
      status: "Completed",
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      degree: "Secondary Education",
      institution: "Atkinson High School",
      period: "2019 - 2020",
      status: "Completed",
      icon: <GraduationCap className="h-5 w-5" />
    }
  ];

  const certificates = [
    {
      name: "MERN Full Stack Development",
      link: "https://drive.google.com/file/d/1cAfF02eUo1mz7sRKRzEBRgjsyrS0PLV-/view?usp=sharing"
    },
    {
      name: "AWS Cloud Practitioner",
      link: "https://drive.google.com/file/d/1yrVWgUowaR_KD3fSkBjdmRLN1BDOlkFX/view?usp=sharing"
    },
    {
      name: "Oracle Generative AI",
      link: "https://drive.google.com/file/d/1k3De4D671DYpmz1jqAChp2Dxws9XN4ch/view?usp=sharing"
    }  ];

  const coursework = [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Computer Networks",
    "Machine Learning",
    "Web Technologies",
    "Software Engineering"
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating innovative solutions through code and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio Section */}
          <div className="space-y-6 animate-slide-in-left">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Hello! I'm Gundala Priya</h3>
              <div className="text-muted-foreground space-y-4 text-lg leading-relaxed">
                <p>
                  I'm a Computer Science and Engineering student at VIT-AP (2022–2026) with 
                  a deep passion for full-stack web development and machine learning. My journey 
                  in technology started with curiosity and has evolved into a commitment to 
                  building practical, user-centered applications.
                </p>
                <p>
                  I specialize in the MERN stack and enjoy the complete development cycle - 
                  from designing intuitive user interfaces to building robust backend systems. 
                  When I'm not coding, I'm exploring machine learning algorithms and finding 
                  ways to solve real-world problems through technology.
                </p>
                <p>
                  I believe in continuous learning and staying updated with the latest 
                  technologies. Every project is an opportunity to grow and create something 
                  meaningful that can make a difference.
                </p>
              </div>
            </div>

            {/* Relevant Coursework */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold">Relevant Coursework</h4>
              <div className="grid grid-cols-2 gap-2">
                {coursework.map((course, index) => (
                  <div
                    key={index}
                    className="text-sm bg-background px-3 py-2 rounded-lg border hover-lift"
                  >
                    {course}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Certificates */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Education Timeline */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <Card key={index} className="hover-lift">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-primary mt-1">
                          {edu.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg">{edu.degree}</h4>
                          <p className="text-muted-foreground">{edu.institution}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {edu.period}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              edu.status === 'Pursuing' 
                                ? 'bg-primary/10 text-primary' 
                                : 'bg-green-100 text-green-700'
                            }`}>
                              {edu.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Certifications</h3>
              <div className="grid gap-3">
                {certificates.map((cert, index) => (
                  <Card key={index} className="hover-lift">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{cert.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-primary hover:text-primary-dark"
                        >
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;