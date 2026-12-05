import { Box, Button, Divider, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import { Link, Navigate } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { formatPrice } from "@/lib/format";
import Wrap from "@/components/ui/Wrap";

interface Order {
  number: string;
  total: number;
  items: number;
  name: string;
  city: string;
  payment: string;
}

const OrderComplete = () => {
  const raw = sessionStorage.getItem("tenue-last-order");
  if (!raw) return <Navigate to="/" replace />;
  const order = JSON.parse(raw) as Order;

  return (
    <Wrap>
      <Box maxW="lg" mx="auto" py={{ base: 16, md: 24 }} textAlign="center">
        <Flex boxSize={14} bg="fg" color="canvas" align="center" justify="center" mx="auto" borderRadius="full">
          <FiCheck size={24} />
        </Flex>
        <Heading fontSize={{ base: "3xl", md: "4xl" }} mt={8}>
          Thank you, {order.name.split(" ")[0]}.
        </Heading>
        <Text color="muted" mt={4}>
          Your order is confirmed and will be on its way to {order.city} within two working days.
        </Text>

        <Stack spacing={3} bg="surface" p={6} mt={10} textAlign="left" fontSize="sm">
          {[
            ["Order number", order.number],
            ["Items", String(order.items)],
            ["Payment", order.payment === "card" ? "Card on delivery" : "Cash on delivery"],
          ].map(([k, v]) => (
            <Flex key={k} justify="space-between">
              <Text color="muted">{k}</Text>
              <Text fontWeight={500}>{v}</Text>
            </Flex>
          ))}
          <Divider />
          <Flex justify="space-between" fontWeight={600} fontSize="md">
            <Text>Total</Text>
            <Text>{formatPrice(order.total)}</Text>
          </Flex>
        </Stack>

        <Button as={Link} to="/products" size="lg" mt={10}>
          Keep shopping
        </Button>
      </Box>
    </Wrap>
  );
};

export default OrderComplete;
