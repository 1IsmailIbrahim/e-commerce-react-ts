import { Box, Button, Flex, Grid, Image, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import { clearCart, removeItem, setQuantity } from "@/app/cartSlice";
import { selectCartItems, useAppDispatch, useAppSelector } from "@/app/store";
import { formatPrice } from "@/lib/format";
import Wrap from "@/components/ui/Wrap";
import PageHeader from "@/components/ui/PageHeader";
import QuantityStepper from "@/components/ui/QuantityStepper";
import EmptyState from "@/components/ui/EmptyState";
import OrderSummary from "@/components/store/OrderSummary";

const CartPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <Wrap>
        <EmptyState
          icon={<FiShoppingBag />}
          title="Your bag is empty"
          text="Have a look around, there's a good chance something will catch your eye."
          action={
            <Button as={Link} to="/products">
              Start shopping
            </Button>
          }
        />
      </Wrap>
    );
  }

  return (
    <Wrap>
      <PageHeader title="Your bag" crumbs={[{ label: "Home", to: "/" }, { label: "Bag" }]}>
        <Button variant="link" fontSize="sm" color="muted" onClick={() => dispatch(clearCart())} alignSelf={{ base: "flex-start", md: "auto" }}>
          Remove all
        </Button>
      </PageHeader>

      <Grid templateColumns={{ base: "1fr", lg: "minmax(0, 1fr) 380px" }} gap={{ base: 10, lg: 16 }} alignItems="start">
        <Stack spacing={0} borderTop="1px solid" borderColor="line">
          {items.map((item) => (
            <Flex key={item.id} gap={{ base: 4, md: 6 }} py={6} borderBottom="1px solid" borderColor="line">
              <Box as={Link} to={`/product/${item.id}`} bg="surface" w={{ base: "96px", md: "128px" }} h={{ base: "120px", md: "160px" }} flexShrink={0}>
                <Image src={item.thumbnail} alt="" w="full" h="full" objectFit="contain" p={3} />
              </Box>
              <Flex direction="column" flex={1} minW={0}>
                <Flex justify="space-between" gap={4}>
                  <Box minW={0}>
                    <Text as={Link} to={`/product/${item.id}`} fontWeight={500} noOfLines={2} _hover={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      {item.title}
                    </Text>
                    <Text fontSize="sm" color="muted" mt={1}>
                      {formatPrice(item.price)} each
                    </Text>
                  </Box>
                  <Text fontWeight={600} sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatPrice(item.price * item.quantity)}
                  </Text>
                </Flex>
                <Flex mt="auto" pt={4} justify="space-between" align="center">
                  <QuantityStepper value={item.quantity} max={item.stock} onChange={(q) => dispatch(setQuantity({ id: item.id, quantity: q }))} />
                  <Button variant="link" fontSize="sm" color="muted" onClick={() => dispatch(removeItem(item.id))}>
                    Remove
                  </Button>
                </Flex>
              </Flex>
            </Flex>
          ))}
        </Stack>

        <Box position={{ lg: "sticky" }} top={{ lg: "160px" }}>
          <OrderSummary>
            <Stack spacing={3}>
              <Button as={Link} to="/checkout" size="lg">
                Checkout
              </Button>
              <Button as={Link} to="/products" variant="ghost">
                Continue shopping
              </Button>
            </Stack>
          </OrderSummary>
        </Box>
      </Grid>
    </Wrap>
  );
};

export default CartPage;
