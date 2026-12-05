import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  AspectRatio,
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Image,
  Skeleton,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight, FiCheck, FiRefreshCw, FiTruck } from "react-icons/fi";
import { useGetProductQuery, useGetProductsQuery } from "@/app/api";
import { formatPrice, productImages } from "@/lib/format";
import { useAddToCart } from "@/hooks/useAddToCart";
import Wrap from "@/components/ui/Wrap";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHeader from "@/components/ui/PageHeader";
import QuantityStepper from "@/components/ui/QuantityStepper";
import ProductGrid from "@/components/product/ProductGrid";
import EmptyState from "@/components/ui/EmptyState";

const ProductPage = () => {
  const id = Number(useParams().id);
  const { data, isLoading, isError } = useGetProductQuery(id, { skip: !id });
  const product = data?.data;
  const firstCat = product?.attributes.categories.data[0];
  const { data: related } = useGetProductsQuery({ category: firstCat?.id, exclude: id, pageSize: 4 }, { skip: !firstCat });
  const add = useAddToCart();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActive(0);
    setQty(1);
  }, [id]);

  if (isError || (!isLoading && !product)) {
    return (
      <Wrap>
        <EmptyState
          title="This piece isn't available"
          text="It may have sold out or been removed."
          action={
            <Button as={Link} to="/products">
              Back to the shop
            </Button>
          }
        />
      </Wrap>
    );
  }

  const images = product ? productImages(product) : [];
  const a = product?.attributes;
  const stock = a?.stock ?? 0;

  return (
    <Wrap>
      <Box display={{ base: "none", md: "block" }}>
        <PageHeader
          title=""
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/products" },
            ...(firstCat ? [{ label: firstCat.attributes.title, to: `/products?category=${firstCat.id}` }] : []),
            { label: a?.title ?? "…" },
          ]}
        />
      </Box>

      <Grid templateColumns={{ base: "1fr", lg: "minmax(0, 1.25fr) minmax(0, 1fr)" }} gap={{ base: 8, lg: 16 }} mt={{ base: 4, md: -6 }}>
        {/* gallery */}
        <Grid templateColumns={{ base: "1fr", md: images.length > 1 ? "72px 1fr" : "1fr" }} gap={4} alignItems="start">
          {images.length > 1 && (
            <Flex direction={{ base: "row", md: "column" }} gap={3} order={{ base: 2, md: 1 }}>
              {images.map((src, i) => (
                <Box
                  key={src}
                  as="button"
                  onClick={() => setActive(i)}
                  bg="surface"
                  boxSize={{ base: 16, md: "72px" }}
                  border="1px solid"
                  borderColor={i === active ? "fg" : "transparent"}
                  aria-label={`Show image ${i + 1}`}
                >
                  <Image src={src} alt="" w="full" h="full" objectFit="contain" p={1.5} />
                </Box>
              ))}
            </Flex>
          )}
          <AspectRatio ratio={4 / 5} bg="surface" order={{ base: 1, md: 2 }}>
            {isLoading ? <Skeleton /> : <Image src={images[active]} alt={a?.title} objectFit="contain" p={{ base: 6, md: 12 }} />}
          </AspectRatio>
        </Grid>

        {/* info */}
        <Box position={{ lg: "sticky" }} top={{ lg: "160px" }} alignSelf="start">
          {isLoading || !a ? (
            <Stack spacing={4}>
              <Skeleton h={4} w="30%" />
              <Skeleton h={10} w="80%" />
              <Skeleton h={6} w="20%" />
              <Skeleton h={24} />
            </Stack>
          ) : (
            <>
              <Eyebrow>{a.categories.data.map((c) => c.attributes.title).join(" · ") || "Tenue"}</Eyebrow>
              <Heading as="h1" fontSize={{ base: "3xl", md: "4xl" }} mt={3} lineHeight={1.05}>
                {a.title}
              </Heading>
              <Text fontSize="xl" mt={4} sx={{ fontVariantNumeric: "tabular-nums" }}>
                {formatPrice(a.price)}
              </Text>
              <Text color="muted" mt={6} lineHeight={1.7}>
                {a.description}
              </Text>

              <Flex align="center" gap={2} mt={8} fontSize="sm" color={stock === 0 ? "muted" : stock <= 5 ? "sale" : "fg"}>
                <Box boxSize={2} borderRadius="full" bg="currentColor" />
                {stock === 0 ? "Sold out" : stock <= 5 ? `Only ${stock} left` : "In stock, ready to ship"}
              </Flex>

              <Flex gap={3} mt={5}>
                <QuantityStepper value={qty} min={1} max={Math.max(stock, 1)} onChange={setQty} />
                <Button flex={1} size="md" isDisabled={stock === 0} onClick={() => product && add(product, qty)}>
                  {stock === 0 ? "Sold out" : "Add to bag"}
                </Button>
              </Flex>

              <Stack spacing={3} mt={8} fontSize="sm" color="muted">
                <Flex align="center" gap={3}>
                  <FiTruck /> Free shipping over $100, otherwise $8
                </Flex>
                <Flex align="center" gap={3}>
                  <FiRefreshCw /> Free returns within 30 days
                </Flex>
                <Flex align="center" gap={3}>
                  <FiCheck /> Dispatched in 1–2 working days
                </Flex>
              </Stack>

              <Accordion allowMultiple mt={10} borderColor="line">
                {[
                  ["Details", a.description],
                  ["Shipping & returns", "Orders over $100 ship free. Anything that doesn't work out can be sent back within 30 days, unworn and with tags."],
                  ["Care", "Follow the care label. Wash cool, dry flat and store away from direct sunlight to keep colours true."],
                ].map(([t, body]) => (
                  <AccordionItem key={t}>
                    <AccordionButton px={0} py={4} _hover={{ bg: "transparent" }} fontWeight={600} fontSize="sm">
                      <Box flex={1} textAlign="left">
                        {t}
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel px={0} pb={5} color="muted" fontSize="sm" lineHeight={1.7}>
                      {body}
                    </AccordionPanel>
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          )}
        </Box>
      </Grid>

      {related && related.data.length > 0 && (
        <Box pt={{ base: 16, md: 28 }}>
          <Flex align="flex-end" justify="space-between" mb={{ base: 6, md: 10 }}>
            <Box>
              <Eyebrow mb={3}>Pairs well with</Eyebrow>
              <Heading fontSize={{ base: "2xl", md: "3xl" }}>More in {firstCat?.attributes.title}</Heading>
            </Box>
            <Button as={Link} to={`/products?category=${firstCat?.id}`} variant="link" rightIcon={<FiArrowRight />} textDecoration="none" fontWeight={600} fontSize="sm">
              View all
            </Button>
          </Flex>
          <ProductGrid products={related.data} />
        </Box>
      )}
    </Wrap>
  );
};

export default ProductPage;
