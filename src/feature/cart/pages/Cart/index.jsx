import CartItemList from "@/feature/cart/components/CartList";
import OrderSummary from "@/feature/cart/components/OrderSummary";
import Title from "@/shared/components/Title";
import { useCart } from "@/shared/providers/cartContext/useCart";
import EmptyCart from "@/feature/cart/components/EmptyCart";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  if (!cartItems || cartItems.length === 0) {
    return (
      <EmptyCart />
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col">
      <Title title="YOUR CART" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <CartItemList
          cartItems={cartItems}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />

        <OrderSummary summaryData={cartItems} />
      </div>
    </section>
  );
}

export default Cart;
