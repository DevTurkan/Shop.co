import React from "react";
import CartItem from "@/feature/cart/components/CartItem";
import Divider from "@/shared/components/Divider";

const CartList = ({ cartItems, onRemove, onUpdateQuantity }) => {
  return (
    <div className="lg:col-span-2 border border-[rgba(0,0,0,0.1)] rounded-2xl p-3.5 md:px-6 md:py-5">
      {cartItems?.map((item, index) => {
        const uniqueKey = `${item.id}-${item.selectedColor?.id}-${item.selectedSize?.id}`;
        return (
          <React.Fragment key={uniqueKey}>
            <CartItem
              item={item}
              onRemove={onRemove}
              onUpdateQuantity={onUpdateQuantity}
          />

            {index !== cartItems.length - 1 && <Divider />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default CartList;
