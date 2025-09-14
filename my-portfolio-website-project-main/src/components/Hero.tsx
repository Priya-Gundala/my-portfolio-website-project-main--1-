import { ArrowDown, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero gradient-animate opacity-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Profile Image - on LEFT side */}
          <div className="relative animate-scale-in order-1 lg:order-1">
            <div className="relative w-80 h-80 mx-auto lg:w-96 lg:h-96">
              <div className="relative w-full h-full overflow-hidden border-4 border-white shadow-strong hover-glow">
                <img
                  src="/lovable-uploads/logo.png"
                  alt="Gundala Priya"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Text Content - on RIGHT side */}
          <div className="space-y-8 animate-fade-in-up order-2 lg:order-2">
            <div className="space-y-4">
              <p className="text-pink-500 font-medium text-lg">Hello, I'm</p>
              <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Gundala{" "}
                <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                  Priya
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Full-Stack Developer & ML Enthusiast
              </p>
            </div>

            <p className="text-pink-700 max-w-xl leading-relaxed">
              Computer Science Engineering student at VIT-AP with a passion for building 
              responsive, interactive applications using the MERN stack and exploring 
              machine learning solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="btn-gradient group"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Work
                <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get In Touch
                <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="flex gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">Years Learning</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4+</div>
                <div className="text-sm text-muted-foreground">Certificates</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToAbout}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
