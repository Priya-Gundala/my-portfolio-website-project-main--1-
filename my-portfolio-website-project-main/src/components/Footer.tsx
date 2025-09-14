import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-pink-500 text-pink-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <div className="font-playfair text-2xl font-bold">
            PRIYA GUNDALA
          </div>
          
          <p className="text-pink-100/80 max-w-md mx-auto">
            Full-Stack Developer passionate about creating innovative solutions
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/Priya-Gundala"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-100/80 hover:text-pink-50 transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/priya-gundala-88a711329/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-100/80 hover:text-pink-50 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:priyapramodita@gmail.com"
              className="text-pink-100/80 hover:text-pink-50 transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <div className="border-t border-pink-100/20 pt-6 text-sm text-pink-100/60">
            <p className="flex items-center justify-center gap-1">
              Made by GUNDALA PRIYA
            </p>
            <p className="mt-2">© 2024 All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
