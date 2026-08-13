import Image from "next/image";
import SectionWrapper from "./_components/layout/section/home-section/SectionWrapper";
import { HOME_CONTENTS } from "@/data/home/home-content";
import ScrollMouseIndicator from "./_components/scroll-mouse-indicator/ScrollMouseIndicator";

export default function Home() {
  return (
    <main className="relative w-full h-dvh bg-white dark:bg-black">
      <div className="relative w-full h-full overflow-hidden mb-20">
        <div className="absolute top-1/2 left-1/2 -translate-1/2 text-8xl font-semibold italic text-amber-400">
          Dreamy Land
        </div>
        <Image
          src={"/images/hero-image.jpg"}
          width={1200}
          height={800}
          alt="hero-image"
          className="object-fit w-full"
        />
        <ScrollMouseIndicator />
      </div>
      <SectionWrapper title={HOME_CONTENTS.welcome.title}>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">{HOME_CONTENTS.welcome.subContent}</p>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">{HOME_CONTENTS.welcome.content}</p>
      </SectionWrapper>
      <SectionWrapper title="It's all start here!">
        <div className="relative w-full h-220 overflow-hidden">
          <Image src={"/images/dreamy-map.png"} fill alt="dreamy-map" className="object-cover" />
        </div>
      </SectionWrapper>
      <SectionWrapper title="Our population">
        <div className="relative w-full h-250 overflow-hidden">
          <Image src={"/images/population.png"} fill alt="dreamy-map" className="object-cover" />
        </div>
      </SectionWrapper>
      <footer className="flex flex-row items-center justify-center p-4">Copyright @DreamyLand</footer>
    </main>
  );
}
