import { Github, Mail, MessageCircle, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="glass border-t border-border/50 py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="/manus-storage/akane-logo_f6dcd09f.png"
                alt="Akane"
                className="w-8 h-8"
              />
              <span className="text-lg font-bold">Akane</span>
            </div>
            <p className="text-foreground/60 text-sm">
              Where anime lovers find their tribe.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#features" className="hover:text-foreground transition-smooth">
                  Features
                </a>
              </li>
              <li>
                <a href="#community" className="hover:text-foreground transition-smooth">
                  Community
                </a>
              </li>
              <li>
                <a href="#roles" className="hover:text-foreground transition-smooth">
                  Roles
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h4 className="font-semibold">Community</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a
                  href="https://discord.gg/akane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-smooth"
                >
                  Discord Server
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Guidelines
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://discord.gg/akane"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-lg hover:bg-card transition-smooth"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="#"
                className="p-2 glass rounded-lg hover:bg-card transition-smooth"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 glass rounded-lg hover:bg-card transition-smooth"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:contact@akane.com"
                className="p-2 glass rounded-lg hover:bg-card transition-smooth"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
            <p>&copy; 2026 Akane Discord Server. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-smooth">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
