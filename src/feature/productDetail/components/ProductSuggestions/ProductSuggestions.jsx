import Card from "@/shared/components/Card";
import Title from "@/shared/components/Title";

const ProductSuggestions = ({ productData }) => {
  return (
    <section id="related-products">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center mb-8">
          <Title title=" You Might Also Like" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <Card
            key={productData.id}
            id={productData.id}
            image={productData.images[0]}
            title={productData.title}
            rate={productData.rating}
            price={productData.price}
            prevPrice={productData?.prevPrice}
            discount={productData?.discountPercentage}
          />
        </div>
      </div>
    </section>
  );
};

export default ProductSuggestions;
