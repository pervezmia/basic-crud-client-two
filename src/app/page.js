import PopularProducts from "@/component/PopularProducts";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      Home page 
      <PopularProducts></PopularProducts>
    </div>
  );
}
