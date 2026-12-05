import { Box, Flex, Grid, Heading, Image, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import Logo from "@/components/ui/Logo";
import ColorModeToggle from "@/components/ui/ColorModeToggle";
import lookRight from "@/images/look-right.webp";

const AuthLayout = ({ title, subtitle, children }: { title: string; subtitle: ReactNode; children: ReactNode }) => (
  <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} minH="100vh">
    <Flex direction="column" px={{ base: 6, md: 12, xl: 20 }} py={{ base: 6, md: 8 }}>
      <Flex justify="space-between" align="center">
        <Logo />
        <ColorModeToggle />
      </Flex>
      <Flex flex={1} align="center" py={12}>
        <Box w="full" maxW="400px" mx={{ base: "auto", lg: 0 }}>
          <Heading fontSize={{ base: "3xl", md: "4xl" }}>{title}</Heading>
          <Text color="muted" mt={3}>
            {subtitle}
          </Text>
          <Box mt={10}>{children}</Box>
        </Box>
      </Flex>
    </Flex>
    <Box display={{ base: "none", lg: "block" }} position="relative" bg="surface">
      <Image src={lookRight} alt="" position="absolute" inset={0} w="full" h="full" objectFit="cover" objectPosition="center 25%" />
    </Box>
  </Grid>
);

export default AuthLayout;
