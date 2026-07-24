import Community from "@/components/Community";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Roles from "@/components/Roles";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <Community />
        <Roles />
      </main>
      <Footer />
    </div>
  );
}
