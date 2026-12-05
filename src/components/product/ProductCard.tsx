import { AspectRatio, Box, Flex, IconButton, Image, Text, Tooltip } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { IProduct } from "@/interfaces";
import { categoryNames, formatPrice, productImages } from "@/lib/format";
import { useAddToCart } from "@/hooks/useAddToCart";

const NEW_DAYS = 45;

const ProductCard = ({ product }: { product: IProduct }) => {
  const add = useAddToCart();
  const { title, price, stock, createdAt } = product.attributes;
  const [first, second] = productImages(product);
  const soldOut = stock <= 0;
  const isNew = createdAt && Date.now() - new Date(createdAt).getTime() < NEW_DAYS * 86400000;

  return (
    <Box as="article" role="group" position="relative">
      <Box as={Link} to={`/product/${product.id}`} display="block" aria-label={title}>
        <AspectRatio ratio={4 / 5} bg="surface" overflow="hidden">
          <Box>
            <Image
              src={first}
              alt=""
              loading="lazy"
              position="absolute"
              inset={0}
              w="full"
              h="full"
              objectFit="contain"
              p={{ base: 4, md: 8 }}
              transition="opacity .35s ease, transform .5s ease"
              _groupHover={{ opacity: second ? 0 : 1, transform: second ? "none" : "scale(1.03)" }}
            />
            {second && (
              <Image
                src={second}
                alt=""
                loading="lazy"
                position="absolute"
                inset={0}
                w="full"
                h="full"
                objectFit="contain"
                p={{ base: 4, md: 8 }}
                opacity={0}
                transition="opacity .35s ease"
                _groupHover={{ opacity: 1 }}
              />
            )}
          </Box>
        </AspectRatio>
      </Box>

      {(soldOut || isNew || stock <= 5) && (
        <Text
          position="absolute"
          top={3}
          left={3}
          fontSize="2xs"
          fontWeight={600}
          letterSpacing="0.12em"
          textTransform="uppercase"
          bg="canvas"
          px={2}
          py={1}
          color={soldOut ? "muted" : stock <= 5 ? "sale" : "fg"}
        >
          {soldOut ? "Sold out" : stock <= 5 ? "Low stock" : "New"}
        </Text>
      )}

      {!soldOut && (
        <Tooltip label="Add to bag" placement="left" openDelay={300}>
          <IconButton
            aria-label={`Add ${title} to bag`}
            icon={<FiPlus size={18} />}
            size="sm"
            position="absolute"
            right={3}
            top={3}
            bg="canvas"
            color="fg"
            _hover={{ bg: "fg", color: "canvas" }}
            opacity={{ base: 1, lg: 0 }}
            transform={{ lg: "translateY(-4px)" }}
            transition="all .2s ease"
            _groupHover={{ opacity: 1, transform: "none" }}
            _focusVisible={{ opacity: 1 }}
            onClick={() => add(product)}
          />
        </Tooltip>
      )}

      <Flex justify="space-between" gap={3} mt={3} align="flex-start">
        <Box minW={0}>
          <Text as={Link} to={`/product/${product.id}`} fontSize="sm" fontWeight={500} noOfLines={1} _hover={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
            {title}
          </Text>
          <Text fontSize="xs" color="muted" mt={0.5} noOfLines={1}>
            {categoryNames(product).join(", ") || "Uncategorised"}
          </Text>
        </Box>
        <Text fontSize="sm" fontWeight={600} sx={{ fontVariantNumeric: "tabular-nums" }} flexShrink={0}>
          {formatPrice(price)}
        </Text>
      </Flex>
    </Box>
  );
};

export default ProductCard;
