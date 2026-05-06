import BestSellingProducts from "@/components/modules/home/BestSellingProducts";
import HeroSection from "@/components/modules/home/HeroSection";
import PromoSection from "@/components/modules/home/PromoSection";
import TopRatedProduct from "@/components/modules/home/TopRatedProduct";
import TwoBannerSection from "@/components/modules/home/TwoBannerSection";
import HomeBanner from "@/components/modules/home/HomeBanner";
import ApproachSection from "@/components/modules/home/ApproachSection";
import CallToActionBanner from "@/components/common/CallToActionBanner";

export default function Home() {
  return (
    <div className="space-y-10">
      <HeroSection  />
      <BestSellingProducts  />
      <PromoSection />
      <TopRatedProduct />
      <TwoBannerSection />
      <HomeBanner />
      <ApproachSection />
      <CallToActionBanner 
        title="Shop Your Perfect Skin Match"
        description="Choose personal care made with thoughtful ingredients for daily comfort and protection Choose personal care made with thoughtful."
        phoneNumber="+880 123 456 789"
        mainImage="/skin-banner.png"
      />
    </div>
  );
}






   