import { Box, Button, Grid, Heading, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import Wrap from "@/components/ui/Wrap";
import Eyebrow from "@/components/ui/Eyebrow";
import lookLeft from "@/images/look-left.webp";

const values = [
  ["01", "A short range", "Around forty pieces at a time. If something doesn't earn its place, it goes."],
  ["02", "Made to last", "We favour honest fabrics and solid construction over trends that fade by autumn."],
  ["03", "Fair prices", "Most of the edit sits under $150. A few investment pieces cost more, and we say why."],
];

const AboutPage = () => (
  <>
    <Wrap pt={{ base: 12, md: 20 }}>
      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: 10, lg: 20 }} alignItems="center">
        <Stack spacing={6}>
          <Eyebrow>About Tenue</Eyebrow>
          <Heading as="h1" fontSize={{ base: "4xl", md: "6xl" }} lineHeight={0.98}>
            Clothes you reach for, not just keep.
          </Heading>
          <Text color="muted" fontSize={{ md: "lg" }} maxW="lg" lineHeight={1.7}>
            Tenue is French for an outfit, the whole look, not one piece. That's how we buy: shirts that go with the trousers you already own,
            shoes you can walk a city in, bags that carry a laptop and still look right at dinner.
          </Text>
          <Text color="muted" fontSize={{ md: "lg" }} maxW="lg" lineHeight={1.7}>
            The range is small and changes slowly. When something sells out we would rather restock it than replace it.
          </Text>
          <Box pt={2}>
            <Button as={Link} to="/products" size="lg">
              Browse the edit
            </Button>
          </Box>
        </Stack>
        <Box position="relative" h={{ base: "420px", md: "620px" }} bg="surface">
          <Image src={lookLeft} alt="Model in a black and cream print shirt and wide shorts" position="absolute" inset={0} w="full" h="full" objectFit="cover" objectPosition="center 30%" />
        </Box>
      </Grid>
    </Wrap>

    <Wrap pt={{ base: 20, md: 32 }}>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 10, md: 12 }} borderTop="1px solid" borderColor="line" pt={{ base: 10, md: 14 }}>
        {values.map(([n, title, text]) => (
          <Box key={n}>
            <Text fontFamily="heading" fontSize="sm" color="muted" sx={{ fontVariantNumeric: "tabular-nums" }}>
              {n}
            </Text>
            <Heading fontSize="xl" mt={4}>
              {title}
            </Heading>
            <Text color="muted" mt={3} lineHeight={1.7}>
              {text}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Wrap>
  </>
);

export default AboutPage;
