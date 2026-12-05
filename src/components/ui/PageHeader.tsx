import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, Flex, Heading, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

interface Props {
  title: string;
  description?: ReactNode;
  crumbs?: { label: string; to?: string }[];
  children?: ReactNode;
}

const PageHeader = ({ title, description, crumbs, children }: Props) => (
  <Flex direction={{ base: "column", md: "row" }} align={{ md: "flex-end" }} justify="space-between" gap={6} pt={{ base: 8, md: 12 }} pb={{ base: 6, md: 8 }}>
    <div>
      {crumbs && (
        <Breadcrumb fontSize="sm" color="muted" mb={4} separator={<FiChevronRight size={12} />}>
          {crumbs.map((c) => (
            <BreadcrumbItem key={c.label} isCurrentPage={!c.to}>
              {c.to ? (
                <BreadcrumbLink as={Link} to={c.to} _hover={{ color: "fg" }}>
                  {c.label}
                </BreadcrumbLink>
              ) : (
                <span>{c.label}</span>
              )}
            </BreadcrumbItem>
          ))}
        </Breadcrumb>
      )}
      {title && (
        <Heading as="h1" fontSize={{ base: "3xl", md: "5xl" }} lineHeight={1.05}>
          {title}
        </Heading>
      )}
      {description && (
        <Text color="muted" mt={3} maxW="lg">
          {description}
        </Text>
      )}
    </div>
    {children}
  </Flex>
);

export default PageHeader;
