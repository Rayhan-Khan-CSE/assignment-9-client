import Banner from "@/components/shared/Banner";
import PizzaCategories from "@/components/shared/Categories";
import FeaturedMenuItems from "@/components/shared/Features";
import HowPizzaHubWorks from "@/components/shared/HowPizzaHubWorks";
import WhyChoosePizzaHub from "@/components/shared/WhyChoosePizzaHub";

export default function Home() {
  return (
        <div>
            <Banner />
            <FeaturedMenuItems/>
            <PizzaCategories/>
            <WhyChoosePizzaHub />
            <HowPizzaHubWorks />
        </div>
    );
    
}
