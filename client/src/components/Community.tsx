import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Community() {
  return (
    <section id="community" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="relative h-96 md:h-full flex items-center justify-center order-2 md:order-1">
          <div className="absolute inset-0 glass rounded-2xl glow-cyan opacity-50"></div>
          <img
            src="/manus-storage/akane-community-hero_1df6477a.png"
            alt="Community"
            className="relative z-10 h-full object-contain drop-shadow-2xl"
          />
        </div>

        {/* Content */}
        <div className="space-y-6 order-1 md:order-2">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold">Our Community</h2>
            <p className="text-lg text-foreground/70">
              Akane is more than just a Discord server—it's a sanctuary for anime fans. We celebrate diversity, foster genuine connections, and create memories together.
            </p>
          </div>

          <div className="space-y-4">
            <div className="glass p-4 rounded-lg">
              <div className="font-semibold mb-1">What We Offer</div>
              <ul className="text-foreground/70 space-y-2 text-sm">
                <li>✨ Anime discussions and recommendations</li>
                <li>🎬 Watch parties and streaming events</li>
                <li>🎨 Creative content and fan art sharing</li>
                <li>🌍 Members from around the world</li>
              </ul>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-pink transition-smooth group w-full sm:w-auto"
            onClick={() => window.open("https://discord.gg/akane", "_blank")}
          >
            Join Our Community
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
}
