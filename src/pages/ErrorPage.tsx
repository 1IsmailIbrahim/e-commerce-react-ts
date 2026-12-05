import { Button, Flex, Heading, Text } from "@chakra-ui/react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : "Unknown error";
  return (
    <Flex direction="column" align="center" justify="center" textAlign="center" minH="100vh" px={6}>
      <Heading fontSize="2xl">Something broke on our side</Heading>
      <Text color="muted" mt={3} maxW="md">
        Try reloading the page. If it keeps happening, resetting the demo data usually helps.
      </Text>
      <Text as="code" fontSize="xs" color="muted" mt={6} bg="surface" px={3} py={2}>
        {message}
      </Text>
      <Button mt={8} onClick={() => (window.location.href = "/")}>
        Back to home
      </Button>
    </Flex>
  );
};

export default ErrorPage;
