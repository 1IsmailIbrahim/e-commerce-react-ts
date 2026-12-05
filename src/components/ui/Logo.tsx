import { Text, TextProps } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const Logo = ({ to = "/", ...props }: TextProps & { to?: string }) => (
  <Text
    as={Link}
    to={to}
    fontFamily="heading"
    fontWeight={700}
    fontSize="xl"
    letterSpacing="0.22em"
    sx={{ fontStretch: "125%" }}
    textTransform="uppercase"
    lineHeight={1}
    {...props}
  >
    Tenue
  </Text>
);

export default Logo;
