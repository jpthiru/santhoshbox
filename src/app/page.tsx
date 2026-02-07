import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Boxes } from "@/components/landing/boxes";
import { WhyDigital } from "@/components/landing/why-digital";
import { Footer } from "@/components/landing/footer";
import { ChatWidget } from "@/components/dashboard/chat-widget";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Boxes />
        <WhyDigital />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
