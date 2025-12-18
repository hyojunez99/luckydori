import BannerSection from "../components/main/BannerSection";
import CategorySection from "../components/main/CategorySection";
import ProductSection from "../components/main/ProductSection";
import BlogSection from "../components/main/BlogSection";

const MainPage = ({ onAdd }) => {
  return (
    <div className="main-page">
      <BannerSection />
      <CategorySection />
      <ProductSection onAdd={onAdd} />
      <BlogSection />
    </div>
  );
};

export default MainPage;
