import { Flex, Heading, Text } from "@chakra-ui/react";
import { ReactNode } from "react";

interface Props {
  title: string;
  text?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

const EmptyState = ({ title, text, icon, action }: Props) => (
  <Flex direction="column" align="center" justify="center" textAlign="center" w="full" py={{ base: 16, md: 24 }} px={5}>
    {icon && (
      <Flex boxSize={14} align="center" justify="center" bg="surface" color="muted" mb={6} fontSize="22px">
        {icon}
      </Flex>
    )}
    <Heading size="md">{title}</Heading>
    {text && (
      <Text color="muted" mt={2} maxW="sm">
        {text}
      </Text>
    )}
    {action && <Flex mt={8} gap={3}>{action}</Flex>}
  </Flex>
);

export default EmptyState;
