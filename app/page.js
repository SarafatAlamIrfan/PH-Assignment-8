import Banner from "@/components/Banner";
import Marquee from "@/components/Marquee";
import FeaturedBooks from "@/components/FeaturedBooks";
import Categories from "@/components/Categories";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <div>
      <Banner />
      <Marquee />
      <FeaturedBooks />
      <Categories />
      <HowItWorks />
    </div>
  );
}
