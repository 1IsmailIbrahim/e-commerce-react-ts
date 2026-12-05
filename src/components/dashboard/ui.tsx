import { Box, BoxProps, Flex, Heading, Text } from "@chakra-ui/react";
import { ReactNode } from "react";

export const DashHeader = ({ title, description, children }: { title: string; description?: string; children?: ReactNode }) => (
  <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ md: "flex-end" }} gap={4} mb={8}>
    <Box>
      <Heading fontSize={{ base: "2xl", md: "3xl" }}>{title}</Heading>
      {description && (
        <Text color="muted" mt={1.5} fontSize="sm">
          {description}
        </Text>
      )}
    </Box>
    {children && (
      <Flex gap={2} wrap="wrap">
        {children}
      </Flex>
    )}
  </Flex>
);

export const Panel = ({ title, action, children, ...rest }: { title?: string; action?: ReactNode; children: ReactNode } & BoxProps) => (
  <Box bg="canvas" border="1px solid" borderColor="line" minW={0} {...rest}>
    {title && (
      <Flex justify="space-between" align="center" px={5} h={14} borderBottom="1px solid" borderColor="line">
        <Text fontWeight={600} fontSize="sm">
          {title}
        </Text>
        {action}
      </Flex>
    )}
    {children}
  </Box>
);
