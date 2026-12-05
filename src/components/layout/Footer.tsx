import { Box, Flex, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useGetCategoriesQuery } from "@/app/api";
import Wrap from "@/components/ui/Wrap";
import Logo from "@/components/ui/Logo";

const Col = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Box>
    <Text fontSize="xs" fontWeight={600} letterSpacing="0.14em" textTransform="uppercase" mb={4}>
      {title}
    </Text>
    <Stack spacing={2.5} fontSize="sm" color="muted">
      {children}
    </Stack>
  </Box>
);

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Box as={Link} to={to} w="fit-content" _hover={{ color: "fg" }}>
    {children}
  </Box>
);

const Footer = () => {
  const { data } = useGetCategoriesQuery();
  return (
    <Box as="footer" borderTop="1px solid" borderColor="line" mt={{ base: 20, md: 28 }}>
      <Wrap py={{ base: 12, md: 16 }}>
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 10, md: 8 }}>
          <Box gridColumn={{ base: "span 2", md: "auto" }}>
            <Logo />
            <Text fontSize="sm" color="muted" mt={4} maxW="xs">
              Clothing, shoes and accessories, edited down to the pieces worth keeping.
            </Text>
          </Box>
          <Col title="Shop">
            <FooterLink to="/products">All products</FooterLink>
            {data?.data.slice(0, 4).map((c) => (
              <FooterLink key={c.id} to={`/products?category=${c.id}`}>
                {c.attributes.title}
              </FooterLink>
            ))}
          </Col>
          <Col title="Help">
            <FooterLink to="/about">About Tenue</FooterLink>
            <FooterLink to="/cart">Your bag</FooterLink>
            <Text>Free shipping over $100</Text>
            <Text>30-day returns</Text>
          </Col>
          <Col title="Project">
            <ChakraLink href="https://github.com/1IsmailIbrahim/e-commerce-react-ts" isExternal _hover={{ color: "fg" }}>
              Source on GitHub
            </ChakraLink>
            <ChakraLink href="https://linkedin.com/in/ismail-ibrahim-i11" isExternal _hover={{ color: "fg" }}>
              LinkedIn
            </ChakraLink>
            <ChakraLink href="https://dummyjson.com" isExternal _hover={{ color: "fg" }}>
              Product photos: DummyJSON
            </ChakraLink>
          </Col>
        </SimpleGrid>
        <Flex mt={14} pt={6} borderTop="1px solid" borderColor="line" justify="space-between" fontSize="xs" color="muted" gap={4} wrap="wrap">
          <Text>© {new Date().getFullYear()} Tenue. A portfolio project by Ismail Ibrahim.</Text>
          <Text>React · TypeScript · Chakra UI · RTK Query</Text>
        </Flex>
      </Wrap>
    </Box>
  );
};

export default Footer;
