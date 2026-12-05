import { Box, BoxProps } from "@chakra-ui/react";

// page-width container used across the store
const Wrap = (props: BoxProps) => <Box maxW="1320px" mx="auto" px={{ base: 5, md: 8, xl: 10 }} {...props} />;

export default Wrap;
