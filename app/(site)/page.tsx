import { Closing } from "@/features/home/Closing";
import { Hero } from "@/features/home/Hero";
import { India } from "@/features/home/India";
import { Mentor } from "@/features/home/Mentor";
import { Scoring } from "@/features/home/Scoring";
import { Story } from "@/features/home/story/Story";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Scoring />
      <Mentor />
      <India />
      <Closing />
    </>
  );
}
