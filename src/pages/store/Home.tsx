import { AspectRatio, Box, Button, Flex, Grid, Heading, Image, SimpleGrid, Skeleton, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiRefreshCw, FiShield, FiTruck } from "react-icons/fi";
import { useGetCategoriesQuery, useGetProductsQuery } from "@/app/api";
import { IProduct } from "@/interfaces";
import { thumbOf } from "@/lib/format";
import Wrap from "@/components/ui/Wrap";
import Eyebrow from "@/components/ui/Eyebrow";
import ProductGrid from "@/components/product/ProductGrid";
import cover from "@/images/cover.webp";
import lookRight from "@/images/look-right.webp";

const SectionHead = ({ eyebrow, title, to, cta = "View all" }: { eyebrow: string; title: string; to: string; cta?: string }) => (
  <Flex align="flex-end" justify="space-between" gap={4} mb={{ base: 6, md: 10 }}>
    <Box>
      <Eyebrow mb={3}>{eyebrow}</Eyebrow>
      <Heading fontSize={{ base: "2xl", md: "4xl" }}>{title}</Heading>
    </Box>
    <Button as={Link} to={to} variant="link" rightIcon={<FiArrowRight />} flexShrink={0} textDecoration="none" fontWeight={600} fontSize="sm">
      {cta}
    </Button>
  </Flex>
);

const CategoryTile = ({ id, title, product }: { id: number; title: string; product?: IProduct }) => (
  <Box as={Link} to={`/products?category=${id}`} role="group" display="block">
    <AspectRatio ratio={3 / 4} bg="surface" overflow="hidden">
      <Box>
        {product && (
          <Image src={thumbOf(product)} alt="" w="full" h="full" objectFit="contain" p={{ base: 5, md: 8 }} transition="transform .5s ease" _groupHover={{ transform: "scale(1.05)" }} />
        )}
      </Box>
    </AspectRatio>
    <Flex justify="space-between" align="center" mt={3}>
      <Text fontWeight={600} fontSize="sm">
        {title}
      </Text>
      <Box color="muted" transition="transform .2s" _groupHover={{ transform: "translateX(3px)", color: "fg" }}>
        <FiArrowRight size={15} />
      </Box>
    </Flex>
  </Box>
);

const HomePage = () => {
  const { data: categories, isLoading: catLoading } = useGetCategoriesQuery();
  const { data: latest, isLoading } = useGetProductsQuery({ pageSize: 8 });
  const { data: all } = useGetProductsQuery({ pageSize: 100, sort: "price:asc" });
  const { data: under } = useGetProductsQuery({ pageSize: 4, maxPrice: 50, sort: "price:desc" });

  const coverFor = (catId: number) => all?.data.find((p) => p.attributes.categories.data.some((c) => c.id === catId));

  return (
    <>
      {/* hero */}
      <Box position="relative" h={{ base: "78vh", md: "86vh" }} minH="520px" maxH="860px" overflow="hidden" bg="ink.900">
        <Image src={cover} alt="Two men wearing printed short-sleeve shirts against a rust-coloured wall" w="full" h="full" objectFit="cover" objectPosition={{ base: "28% center", md: "center" }} />
        <Box position="absolute" inset={0} bgGradient="linear(to-t, blackAlpha.700 0%, blackAlpha.300 40%, transparent 70%)" />
        <Wrap position="absolute" insetX={0} bottom={{ base: 10, md: 16 }} color="white">
          <Text fontSize="xs" fontWeight={600} letterSpacing="0.18em" textTransform="uppercase" opacity={0.85} mb={4}>
            New season
          </Text>
          <Heading as="h1" fontSize={{ base: "4xl", md: "6xl", xl: "7xl" }} lineHeight={0.98} maxW="14ch">
            Dressed for the long days.
          </Heading>
          <Text mt={5} maxW="md" fontSize={{ base: "md", md: "lg" }} opacity={0.88}>
            Easy shirts, quiet dresses and the shoes to walk in them. A short edit, restocked often.
          </Text>
          <Flex gap={3} mt={8} wrap="wrap">
            <Button as={Link} to="/products" variant="light" size="lg">
              Shop new in
            </Button>
            <Button as={Link} to="/about" size="lg" variant="outline" color="white" borderColor="whiteAlpha.700" _hover={{ bg: "whiteAlpha.200" }}>
              Our approach
            </Button>
          </Flex>
        </Wrap>
      </Box>

      {/* service strip */}
      <Box borderBottom="1px solid" borderColor="line">
        <Wrap>
          <SimpleGrid columns={{ base: 1, md: 3 }} py={{ base: 5, md: 6 }} spacing={{ base: 3, md: 6 }} fontSize="sm">
            {[
              [FiTruck, "Free shipping on orders over $100"],
              [FiRefreshCw, "30 days to change your mind"],
              [FiShield, "Secure checkout, no account needed to browse"],
            ].map(([Icon, label]) => (
              <Flex key={label as string} align="center" gap={3} justify={{ md: "center" }} color="muted">
                <Icon size={16} />
                <Text>{label as string}</Text>
              </Flex>
            ))}
          </SimpleGrid>
        </Wrap>
      </Box>

      {/* categories */}
      <Wrap pt={{ base: 16, md: 24 }}>
        <SectionHead eyebrow="Collections" title="Shop by category" to="/products" cta="Shop all" />
        <Grid
          templateColumns={{ base: "repeat(7, 62%)", sm: "repeat(7, 40%)", md: "repeat(4, 1fr)", xl: "repeat(7, 1fr)" }}
          gap={{ base: 3, md: 5 }}
          overflowX={{ base: "auto", md: "visible" }}
          mx={{ base: -5, md: 0 }}
          px={{ base: 5, md: 0 }}
          pb={{ base: 2, md: 0 }}
          sx={{ scrollSnapType: "x mandatory", scrollPaddingInline: "20px", "& > *": { scrollSnapAlign: "start" }, scrollbarWidth: "none" }}
        >
          {catLoading
            ? Array.from({ length: 7 }, (_, i) => (
                <AspectRatio key={i} ratio={3 / 4}>
                  <Skeleton />
                </AspectRatio>
              ))
            : categories?.data.map((c) => <CategoryTile key={c.id} id={c.id} title={c.attributes.title} product={coverFor(c.id)} />)}
        </Grid>
      </Wrap>

      {/* new in */}
      <Wrap pt={{ base: 16, md: 28 }}>
        <SectionHead eyebrow="Just in" title="New arrivals" to="/products" />
        <ProductGrid products={latest?.data} isLoading={isLoading} />
      </Wrap>

      {/* editorial */}
      <Wrap pt={{ base: 16, md: 28 }}>
        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} bg="surface" alignItems="stretch">
          <Box minH={{ base: "360px", md: "560px" }} position="relative">
            <Image src={lookRight} alt="Model in a rust print shirt over a white tee" position="absolute" inset={0} w="full" h="full" objectFit="cover" objectPosition="center 20%" loading="lazy" />
          </Box>
          <Stack justify="center" spacing={6} p={{ base: 8, md: 14, xl: 20 }}>
            <Eyebrow>The edit</Eyebrow>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} lineHeight={1.02}>
              Fewer pieces, worn more often.
            </Heading>
            <Text color="muted" fontSize={{ md: "lg" }} maxW="md">
              We keep the range small on purpose. Every shirt, dress and pair of shoes is picked to work with the rest of the wardrobe, not just
              this season.
            </Text>
            <Box>
              <Button as={Link} to="/about" variant="outline" rightIcon={<FiArrowRight />}>
                Read more
              </Button>
            </Box>
          </Stack>
        </Grid>
      </Wrap>

      {/* under 50 */}
      <Wrap pt={{ base: 16, md: 28 }}>
        <SectionHead eyebrow="Easy picks" title="Under $50" to="/products?sort=price:asc" />
        <ProductGrid products={under?.data} isLoading={!under} skeletons={4} />
      </Wrap>
    </>
  );
};

export default HomePage;
