import Hero from "@/components/Hero";
import About from "@/components/About";
import LampStory from "@/components/LampStory"
import Services from "@/components/Services";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import Footer from "@/components/Footer";
import FooterSignature from "@/components/FooterSignature";
import { projects } from "@/data/projects";
import Loader from "@/components/Loader";

export default function Home() {
    return (
        <main className="w-full bg-neutral-100">
            <Loader/>
            <Hero />
            <About />
            <LampStory />
            <Services />
            <InfiniteCarousel projects={projects} />
            <Footer />
            <FooterSignature />
        </main>
    );
}