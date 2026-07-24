import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/manus-storage/akane-logo_f6dcd09f.png"
            alt="Akane"
            className="w-8 h-8"
          />
          <span className="text-xl font-bold text-foreground">Akane</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-foreground/80 hover:text-foreground transition-smooth">
            Features
          </a>
          <a href="#community" className="text-foreground/80 hover:text-foreground transition-smooth">
            Community
          </a>
          <a href="#roles" className="text-foreground/80 hover:text-foreground transition-smooth">
            Roles
          </a>
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-pink transition-smooth"
            onClick={() => window.open("https://discord.gg/akane", "_blank")}
          >
            Join Discord
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-card rounded-lg transition-smooth"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden glass border-t border-border/50">
          <nav className="container py-4 flex flex-col gap-4">
            <a
              href="#features"
              className="text-foreground/80 hover:text-foreground transition-smooth"
              onClick={() => setIsOpen(false)}
            >
              Features
            </a>
            <a
              href="#community"
              className="text-foreground/80 hover:text-foreground transition-smooth"
              onClick={() => setIsOpen(false)}
            >
              Community
            </a>
            <a
              href="#roles"
              className="text-foreground/80 hover:text-foreground transition-smooth"
              onClick={() => setIsOpen(false)}
            >
              Roles
            </a>
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-pink transition-smooth"
              onClick={() => {
                window.open("https://discord.gg/akane", "_blank");
                setIsOpen(false);
              }}
            >
              Join Discord
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
