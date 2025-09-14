import { ExternalLink, Github, ShoppingBag, Utensils, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Pneumonia Detection ",
      description:
        "Built a machine learning–based system to detect Pneumonia from chest X-ray images. The aim of this project was to assist medical professionals by providing an efficient and accurate diagnostic aid.",
      icon: <Utensils className="h-6 w-6" />,
      image: "/api/placeholder/600/400",
      technologies: [
        "React",
        "Tailwind CSS",
        "Vercel",
        "Next.js",
      ],
      features: [
        "SEO-Optimized Blog Layout",
        "Responsive Design",
        "Lightweight & Fast",
        "Dynamic Content Rendering",
        "User-friendly Interface",
      ],
      liveUrl: "https://colab.research.google.com/drive/1DJiY__GNGie1cZlXfkxAjOBhJVGZBCni?usp=sharing",
      githubUrl: "https://github.com/Priya-Gundala/pneumonia-detection",
      gradient: "from-pink-400 to-pink-600",
    },
    {
      title: "MIND-MESH",
      description:
        "An e-commerce platform with product catalog, shopping cart, wishlist, payments, and order tracking.",
      icon: <ShoppingBag className="h-6 w-6" />,
      image: "/api/placeholder/600/400",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "Stripe",
        "Tailwind CSS",
      ],
      features: [
        "Product Catalog & Search",
        "Shopping Cart & Wishlist",
        "Secure Payment Processing",
        "User Profile Management",
        "Order History & Tracking",
      ],
      liveUrl: "https://mind-mesh-r2s9.vercel.app",
      githubUrl: "https://github.com/Priya-Gundala/MIND-MESH",
      gradient: "from-pink-400 to-pink-600",
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-lg text-pink-700 max-w-2xl mx-auto">
            A showcase of my recent work and technical expertise
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 bg-gradient-card shadow-soft hover-lift hover-glow animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                  >
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    {project.liveUrl !== "#" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="hover:text-pink-600"
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="hover:text-pink-600"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-xl font-semibold text-pink-600">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-pink-700 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm text-pink-600 mb-2">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-pink-100 text-pink-600 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm text-pink-600 mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="text-sm text-pink-700 flex items-center gap-2"
                        >
                          <div className="w-1.5 h-1.5 bg-pink-600 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  {project.liveUrl !== "#" && (
                    <Button asChild className="btn-gradient flex-1 bg-pink-500 text-pink-50">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button variant="outline" asChild className="flex-1 border-pink-600 text-pink-600">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in">
          <h3 className="text-2xl font-semibold mb-4 text-pink-600">Want to See More?</h3>
          <p className="text-pink-700 mb-6 max-w-xl mx-auto">
            These are just a few highlights from my portfolio. Check out my
            GitHub for more projects and contributions.
          </p>
          <Button asChild className="btn-gradient bg-pink-500 text-pink-50">
            <a
              href="https://github.com/Priya-Gundala"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-4 w-4" />
              View All Projects
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
