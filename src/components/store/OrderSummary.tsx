import { Box, Divider, Flex, Stack, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import { selectSubtotal, useAppSelector } from "@/app/store";
import { formatPrice, shippingFor } from "@/lib/format";

const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
  <Flex justify="space-between" fontSize={strong ? "md" : "sm"} fontWeight={strong ? 600 : 400} color={strong ? "fg" : "muted"}>
    <Text>{label}</Text>
    <Text color="fg" sx={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
    </Text>
  </Flex>
);

const OrderSummary = ({ children, title = "Summary" }: { children?: ReactNode; title?: string }) => {
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = shippingFor(subtotal);
  return (
    <Box bg="surface" p={{ base: 6, md: 8 }}>
      <Text fontWeight={600} mb={6}>
        {title}
      </Text>
      <Stack spacing={3}>
        <Row label="Subtotal" value={formatPrice(subtotal)} />
        <Row label="Shipping" value={shipping ? formatPrice(shipping) : "Free"} />
        <Row label="Taxes" value="Included" />
      </Stack>
      <Divider my={5} />
      <Row label="Total" value={formatPrice(subtotal + shipping)} strong />
      {children && <Box mt={6}>{children}</Box>}
    </Box>
  );
};

export default OrderSummary;
