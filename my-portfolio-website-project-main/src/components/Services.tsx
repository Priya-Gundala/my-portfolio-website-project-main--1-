import { Code, Palette, Server, ShoppingCart, Brain, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: <Code className="h-10 w-10" />,
      title: "Web Development",
      description: "Full-stack web applications using the MERN stack with modern design principles and best practices.",
      features: [
        "React.js Frontend Development",
        "Node.js & Express Backend",
        "MongoDB Database Integration",
        "Responsive Design"
      ],
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: <Palette className="h-10 w-10" />,
      title: "Frontend Development",
      description: "Beautiful, responsive user interfaces that provide excellent user experience across all devices.",
      features: [
        "Modern UI/UX Design",
        "Mobile-First Approach",
        "Interactive Components",
        "Performance Optimization"
      ],
      gradient: "from-pink-500 to-rose-600"
    },
    {
      icon: <Server className="h-10 w-10" />,
      title: "Backend & API Development",
      description: "Robust server-side applications and RESTful APIs with secure authentication and data management.",
      features: [
        "RESTful API Development",
        "Database Design",
        "Authentication Systems",
        "Server Optimization"
      ],
      gradient: "from-green-500 to-teal-600"
    },
    {
      icon: <ShoppingCart className="h-10 w-10" />,
      title: "E-commerce Solutions",
      description: "Complete e-commerce platforms with payment integration, inventory management, and admin panels.",
      features: [
        "Payment Gateway Integration",
        "Shopping Cart Functionality",
        "Order Management",
        "Admin Dashboard"
      ],
      gradient: "from-orange-500 to-red-600"
    },
    {
      icon: <Brain className="h-10 w-10" />,
      title: "Machine Learning Solutions",
      description: "Intelligent applications using machine learning algorithms for prediction and automation.",
      features: [
        "Data Analysis & Visualization",
        "Predictive Modeling",
        "Image Classification",
        "Algorithm Implementation"
      ],
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, efficiency, and scalability with modern development practices.",
      features: [
        "Code Optimization",
        "Database Optimization",
        "Caching Strategies",
        "Load Time Improvement"
      ],
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
            Services I <span className="bg-gradient-primary bg-clip-text text-transparent">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive development services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover-lift hover-glow border-0 bg-gradient-card shadow-soft overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-primary">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in">
          <div className="bg-gradient-primary p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Let's collaborate to create something amazing together. I'm always excited to work on new challenges and bring innovative ideas to life.
            </p>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;