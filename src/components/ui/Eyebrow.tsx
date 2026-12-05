import { Text, TextProps } from "@chakra-ui/react";

const Eyebrow = (props: TextProps) => (
  <Text fontSize="xs" fontWeight={600} letterSpacing="0.16em" textTransform="uppercase" color="muted" {...props} />
);

export default Eyebrow;
