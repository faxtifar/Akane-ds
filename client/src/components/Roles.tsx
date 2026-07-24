import { Badge } from "@/components/ui/badge";

const roles = [
  {
    name: "Members",
    description: "Everyone who joins Akane",
    color: "bg-blue-500/20 text-blue-300",
  },
  {
    name: "Anime Enthusiasts",
    description: "Active members who participate in discussions",
    color: "bg-purple-500/20 text-purple-300",
  },
  {
    name: "Moderators",
    description: "Trusted members who help keep the community safe",
    color: "bg-green-500/20 text-green-300",
  },
  {
    name: "Admins",
    description: "Community leaders and organizers",
    color: "bg-red-500/20 text-red-300",
  },
];

export default function Roles() {
  return (
    <section id="roles" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Server Roles</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Different roles help organize our community and recognize active members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl hover:bg-card/50 transition-smooth"
            >
              <Badge className={`${role.color} mb-4`}>{role.name}</Badge>
              <p className="text-foreground/70">{role.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 glass p-8 rounded-xl text-center">
          <h3 className="text-2xl font-bold mb-4">How to Get Roles?</h3>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Join our Discord server and start participating! As you engage with the community, you'll unlock new roles and responsibilities. Our moderators will recognize your contributions and reward your dedication.
          </p>
        </div>
      </div>
    </section>
  );
}
