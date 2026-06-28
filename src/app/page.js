import Banner from "@/component/Banner";
import PopularProducts from "@/component/PopularProducts";
import TopProducts from "@/component/TopProducts";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <Banner></Banner>
      {/* <PopularProducts></PopularProducts> */}
      <TopProducts></TopProducts>
    </div>
  );
}
