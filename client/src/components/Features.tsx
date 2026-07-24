import { Heart, MessageCircle, Shield, Sparkles, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Supportive Community",
    description: "A place where you're supported and understood by people who share your passion for anime.",
  },
  {
    icon: MessageCircle,
    title: "Warm Discussions",
    description: "Engage in meaningful conversations about anime, manga, and everything in between.",
  },
  {
    icon: Users,
    title: "New Friends",
    description: "Find your people and build lasting friendships with fellow anime enthusiasts.",
  },
  {
    icon: Sparkles,
    title: "Exclusive Events",
    description: "Participate in community events, watch parties, and special activities.",
  },
  {
    icon: Shield,
    title: "Safe Space",
    description: "A moderated, welcoming environment for all members of our community.",
  },
  {
    icon: Zap,
    title: "Always Active",
    description: "24/7 community engagement with members from around the world.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Why Join Akane?</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover what makes our community special and why 1160+ members call Akane home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="glass p-6 rounded-xl hover:bg-card/50 transition-smooth group cursor-pointer"
              >
                <div className="mb-4 inline-block p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-smooth">
                  <Icon className="text-primary group-hover:text-cyan-400 transition-colors" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
