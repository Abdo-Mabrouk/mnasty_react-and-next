import HeroSection from "@/components/HeroSection/HeroSection";
import HomeCourses from "@/components/HomeCourses/HomeCourses";
import HomePart2 from "@/components/HomePart2/HomePart2";
import HomePart3 from "@/components/HomePart3/HomePart3";
import Navbar from "@/components/Navbar/Navbar";

export default function Home() {
  return (
    <>
    <Navbar/>
    <HeroSection/>
    <HomeCourses/>
    <HomePart2/>
    <HomePart3/>
    </>
  );
}
