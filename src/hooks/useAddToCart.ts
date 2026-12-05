import { useToast } from "@chakra-ui/react";
import { addItem } from "@/app/cartSlice";
import { openCart } from "@/app/uiSlice";
import { useAppDispatch } from "@/app/store";
import { IProduct } from "@/interfaces";
import { thumbOf } from "@/lib/format";

export const useAddToCart = () => {
  const dispatch = useAppDispatch();
  const toast = useToast();

  return (product: IProduct, quantity = 1) => {
    const { title, price, stock } = product.attributes;
    if (stock <= 0) {
      toast({ title: "This piece is sold out", status: "warning", duration: 2500 });
      return;
    }
    dispatch(addItem({ id: product.id, title, price, stock, thumbnail: thumbOf(product), quantity }));
    dispatch(openCart());
  };
};
