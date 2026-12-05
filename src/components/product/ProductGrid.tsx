import { AspectRatio, Box, SimpleGrid, SimpleGridProps, Skeleton } from "@chakra-ui/react";
import { IProduct } from "@/interfaces";
import ProductCard from "./ProductCard";

interface Props extends SimpleGridProps {
  products?: IProduct[];
  isLoading?: boolean;
  skeletons?: number;
}

const ProductGrid = ({ products, isLoading, skeletons = 8, ...rest }: Props) => (
  <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} columnGap={{ base: 3, md: 6 }} rowGap={{ base: 8, md: 12 }} {...rest}>
    {isLoading
      ? Array.from({ length: skeletons }, (_, i) => (
          <Box key={i}>
            <AspectRatio ratio={4 / 5}>
              <Skeleton />
            </AspectRatio>
            <Skeleton h={3} mt={4} w="70%" />
            <Skeleton h={3} mt={2} w="35%" />
          </Box>
        ))
      : products?.map((p) => <ProductCard key={p.id} product={p} />)}
  </SimpleGrid>
);

export default ProductGrid;
