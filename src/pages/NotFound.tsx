import { Button, Flex, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import Wrap from "@/components/ui/Wrap";

const NotFound = () => (
  <Wrap>
    <Flex direction="column" align="center" textAlign="center" py={{ base: 20, md: 32 }}>
      <Text fontFamily="heading" fontSize={{ base: "7xl", md: "9xl" }} fontWeight={600} lineHeight={1} sx={{ fontStretch: "125%" }}>
        404
      </Text>
      <Heading fontSize={{ base: "xl", md: "2xl" }} mt={6}>
        This page has moved on
      </Heading>
      <Text color="muted" mt={3} maxW="sm">
        The link may be old or the piece may no longer be in the edit.
      </Text>
      <Flex gap={3} mt={10}>
        <Button as={Link} to="/products">
          Shop all
        </Button>
        <Button as={Link} to="/" variant="outline">
          Home
        </Button>
      </Flex>
    </Flex>
  </Wrap>
);

export default NotFound;
