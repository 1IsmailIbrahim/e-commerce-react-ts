import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import { closeCart } from "@/app/uiSlice";
import { removeItem, setQuantity } from "@/app/cartSlice";
import { selectCartCount, selectCartItems, selectSubtotal, useAppDispatch, useAppSelector } from "@/app/store";
import { SHIPPING_FREE_FROM, formatPrice } from "@/lib/format";
import QuantityStepper from "@/components/ui/QuantityStepper";
import EmptyState from "@/components/ui/EmptyState";

const CartDrawer = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const open = useAppSelector((s) => s.ui.cartOpen);
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const subtotal = useAppSelector(selectSubtotal);
  const close = () => dispatch(closeCart());
  const toFree = SHIPPING_FREE_FROM - subtotal;

  const go = (to: string) => {
    close();
    navigate(to);
  };

  return (
    <Drawer isOpen={open} onClose={close} placement="right" size="sm">
      <DrawerOverlay />
      <DrawerContent borderLeft="1px solid" borderColor="line">
        <DrawerCloseButton top={5} right={5} borderRadius={0} />
        <DrawerHeader borderBottom="1px solid" borderColor="line" py={5} px={6} fontSize="md" fontWeight={600}>
          Your bag {count > 0 && <Text as="span" color="muted" fontWeight={400}>({count})</Text>}
        </DrawerHeader>

        {items.length === 0 ? (
          <DrawerBody display="flex" alignItems="center" justifyContent="center">
            <EmptyState
              icon={<FiShoppingBag />}
              title="Your bag is empty"
              text="Pieces you add will show up here."
              action={<Button onClick={() => go("/products")}>Start shopping</Button>}
            />
          </DrawerBody>
        ) : (
          <>
            <Box px={6} py={3} bg="surface" fontSize="sm">
              {toFree > 0 ? (
                <Text>
                  Add <b>{formatPrice(toFree)}</b> more for free shipping.
                </Text>
              ) : (
                <Text>Your order ships free.</Text>
              )}
            </Box>
            <DrawerBody px={6} py={2}>
              <Stack divider={<Box borderBottom="1px solid" borderColor="line" />} spacing={0}>
                {items.map((item) => (
                  <Flex key={item.id} gap={4} py={5}>
                    <Box as={Link} to={`/product/${item.id}`} onClick={close} bg="surface" w="84px" h="104px" flexShrink={0}>
                      <Image src={item.thumbnail} alt="" w="full" h="full" objectFit="contain" p={2} />
                    </Box>
                    <Flex direction="column" flex={1} minW={0}>
                      <Flex justify="space-between" gap={3}>
                        <Text fontSize="sm" fontWeight={500} noOfLines={2}>
                          {item.title}
                        </Text>
                        <Text fontSize="sm" fontWeight={600} flexShrink={0}>
                          {formatPrice(item.price * item.quantity)}
                        </Text>
                      </Flex>
                      <Text fontSize="xs" color="muted" mt={1}>
                        {formatPrice(item.price)} each
                      </Text>
                      <Flex mt="auto" justify="space-between" align="center">
                        <QuantityStepper size="sm" value={item.quantity} max={item.stock} onChange={(q) => dispatch(setQuantity({ id: item.id, quantity: q }))} />
                        <Button variant="link" size="sm" fontSize="xs" color="muted" onClick={() => dispatch(removeItem(item.id))}>
                          Remove
                        </Button>
                      </Flex>
                    </Flex>
                  </Flex>
                ))}
              </Stack>
            </DrawerBody>
            <DrawerFooter flexDirection="column" alignItems="stretch" gap={3} borderTop="1px solid" borderColor="line" px={6} py={5}>
              <Flex justify="space-between" fontWeight={600}>
                <Text>Subtotal</Text>
                <Text>{formatPrice(subtotal)}</Text>
              </Flex>
              <Text fontSize="xs" color="muted" mt={-2}>
                Shipping calculated at checkout.
              </Text>
              <Button size="lg" onClick={() => go("/checkout")}>
                Checkout
              </Button>
              <Button variant="outline" onClick={() => go("/cart")}>
                View bag
              </Button>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
};

export default CartDrawer;
