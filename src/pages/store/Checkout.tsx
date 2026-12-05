import { Box, Button, Flex, FormControl, FormErrorMessage, FormLabel, Grid, Image, Input, Radio, RadioGroup, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { clearCart } from "@/app/cartSlice";
import { selectCartItems, selectSubtotal, useAppDispatch, useAppSelector } from "@/app/store";
import { useSession } from "@/lib/session";
import { formatPrice, shippingFor } from "@/lib/format";
import Wrap from "@/components/ui/Wrap";
import PageHeader from "@/components/ui/PageHeader";
import OrderSummary from "@/components/store/OrderSummary";

const fields = [
  { name: "fullName", label: "Full name", span: 2, autoComplete: "name" },
  { name: "address", label: "Street address", span: 2, autoComplete: "street-address" },
  { name: "city", label: "City", span: 1, autoComplete: "address-level2" },
  { name: "postcode", label: "Postcode", span: 1, autoComplete: "postal-code" },
  { name: "phone", label: "Phone", span: 2, autoComplete: "tel" },
] as const;

type Form = Record<(typeof fields)[number]["name"], string>;

const Section = ({ step, title, children }: { step: number; title: string; children: React.ReactNode }) => (
  <Box py={8} borderTop="1px solid" borderColor="line">
    <Flex align="baseline" gap={3} mb={6}>
      <Text fontSize="sm" color="muted" sx={{ fontVariantNumeric: "tabular-nums" }}>
        0{step}
      </Text>
      <Text fontWeight={600} fontSize="lg">
        {title}
      </Text>
    </Flex>
    {children}
  </Box>
);

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useSession();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  const [form, setForm] = useState<Form>({ fullName: user?.username ?? "", address: "", city: "", postcode: "", phone: "" });
  const [payment, setPayment] = useState("card");
  const [touched, setTouched] = useState(false);
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const missing = (k: keyof Form) => touched && !form[k].trim();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (fields.some((f) => !form[f.name].trim())) return;
    setPlacing(true);
    // no orders endpoint on the backend, so the order lives in this tab only
    setTimeout(() => {
      const order = {
        number: `TN-${Math.floor(100000 + Math.random() * 900000)}`,
        total: subtotal + shippingFor(subtotal),
        items: items.reduce((n, i) => n + i.quantity, 0),
        name: form.fullName,
        city: form.city,
        payment,
      };
      sessionStorage.setItem("tenue-last-order", JSON.stringify(order));
      dispatch(clearCart());
      navigate("/checkout/complete", { replace: true });
    }, 700);
  };

  return (
    <Wrap>
      <PageHeader title="Checkout" crumbs={[{ label: "Bag", to: "/cart" }, { label: "Checkout" }]} />
      <Grid as="form" onSubmit={submit} noValidate templateColumns={{ base: "1fr", lg: "minmax(0, 1fr) 400px" }} gap={{ base: 6, lg: 16 }} alignItems="start">
        <Box>
          <Section step={1} title="Contact">
            <Text fontSize="sm" color="muted">
              Signed in as <Text as="span" color="fg" fontWeight={500}>{user?.email}</Text>
            </Text>
          </Section>

          <Section step={2} title="Shipping address">
            <SimpleGrid columns={2} spacingX={4} spacingY={5}>
              {fields.map((f) => (
                <FormControl key={f.name} gridColumn={`span ${f.span}`} isInvalid={missing(f.name)}>
                  <FormLabel fontSize="sm" mb={1.5}>
                    {f.label}
                  </FormLabel>
                  <Input autoComplete={f.autoComplete} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                  <FormErrorMessage fontSize="xs">Required</FormErrorMessage>
                </FormControl>
              ))}
            </SimpleGrid>
          </Section>

          <Section step={3} title="Payment">
            <RadioGroup value={payment} onChange={setPayment}>
              <Stack spacing={0} border="1px solid" borderColor="line">
                {[
                  ["card", "Card on delivery", "Pay by card when your order arrives."],
                  ["cash", "Cash on delivery", "Have the exact amount ready if you can."],
                ].map(([value, label, hint], i) => (
                  <Flex key={value} as="label" gap={4} p={5} cursor="pointer" borderTop={i ? "1px solid" : "none"} borderColor="line" bg={payment === value ? "surface" : "transparent"}>
                    <Radio value={value} mt={0.5} />
                    <Box>
                      <Text fontWeight={500} fontSize="sm">
                        {label}
                      </Text>
                      <Text fontSize="sm" color="muted">
                        {hint}
                      </Text>
                    </Box>
                  </Flex>
                ))}
              </Stack>
            </RadioGroup>
          </Section>
        </Box>

        <Box position={{ lg: "sticky" }} top={{ lg: "160px" }}>
          <OrderSummary title={`Your order (${items.reduce((n, i) => n + i.quantity, 0)})`}>
            <Stack spacing={4} mb={6} mt={-2}>
              {items.map((i) => (
                <Flex key={i.id} gap={3} align="center">
                  <Box position="relative" bg="canvas" boxSize={14} flexShrink={0}>
                    <Image src={i.thumbnail} alt="" w="full" h="full" objectFit="contain" p={1} />
                    <Flex position="absolute" top={-2} right={-2} boxSize={5} bg="fg" color="canvas" fontSize="2xs" fontWeight={700} borderRadius="full" align="center" justify="center">
                      {i.quantity}
                    </Flex>
                  </Box>
                  <Text fontSize="sm" flex={1} noOfLines={1}>
                    {i.title}
                  </Text>
                  <Text fontSize="sm">{formatPrice(i.price * i.quantity)}</Text>
                </Flex>
              ))}
            </Stack>
            <Button type="submit" size="lg" w="full" isLoading={placing} loadingText="Placing order">
              Place order
            </Button>
            <Text fontSize="xs" color="muted" mt={3} textAlign="center">
              Demo checkout, nothing is charged. <Link to="/cart" style={{ textDecoration: "underline" }}>Edit bag</Link>
            </Text>
          </OrderSummary>
        </Box>
      </Grid>
    </Wrap>
  );
};

export default CheckoutPage;
