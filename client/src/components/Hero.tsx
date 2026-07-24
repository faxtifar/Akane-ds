import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen pt-24 pb-12 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6 animate-fade-in">
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent">
                Akane
              </span>
            </h1>
            <p className="text-lg text-foreground/80 max-w-lg">
              Where anime lovers find their tribe. A cozy corner of the internet with 1160+ members already here. Your spot's waiting.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-primary">1160+</div>
              <div className="text-sm text-foreground/60">Members</div>
            </div>
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-cyan-400">380</div>
              <div className="text-sm text-foreground/60">Online</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-pink transition-smooth group"
              onClick={() => window.open("https://discord.gg/akane", "_blank")}
            >
              Join Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-card transition-smooth"
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
            </Button>
          </div>

          {/* Quick Info */}
          <div className="flex gap-6 pt-4 text-sm text-foreground/70">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-primary" />
              <span>Active Community</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-cyan-400" />
              <span>Always Growing</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-96 md:h-full flex items-center justify-center">
          <div className="absolute inset-0 glass rounded-2xl glow-pink opacity-50"></div>
          <img
            src="/manus-storage/akane-hero-character_96203150.png"
            alt="Akane Character"
            className="relative z-10 h-full object-contain drop-shadow-2xl animate-float"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
