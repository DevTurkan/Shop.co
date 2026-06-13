import { Link } from "react-router-dom";
import Card from "@/shared/components/Card"

 const ProductSection = ({ title, products, linkPath, className = "" }) => {

  return (
    <section className={`max-w-7xl mx-auto py-10 px-6 ${className}`}>
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-10 uppercase">
        {title}
      </h2>

     <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 md:gap-5">
        {products.map((p, index) => (
          <div key={p.id} className={`${index > 1 ? 'hidden md:block' : ''}`}>
            <Card 
              image={p.thumbnail}
              title={p.title}
              rate={p.rating}
              price={p.price}
              prevPrice={(p.price / (1 - p.discountPercentage / 100)).toFixed(2)}
              discount={Math.round(p.discountPercentage)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Link 
          to={linkPath}
          className="w-full md:w-auto border border-gray-200 px-12 py-3 rounded-full hover:bg-gray-100 transition text-center"
        >
          View All
        </Link>
      </div>
    </section>
  );
};

export default ProductSection;