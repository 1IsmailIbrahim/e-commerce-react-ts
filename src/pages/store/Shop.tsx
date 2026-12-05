import { Box, Button, Flex, HStack, Select, Text } from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { useGetCategoriesQuery, useGetProductsQuery } from "@/app/api";
import Wrap from "@/components/ui/Wrap";
import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/product/ProductGrid";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";

const SORTS = [
  { value: "createdAt:desc", label: "Newest" },
  { value: "price:asc", label: "Price, low to high" },
  { value: "price:desc", label: "Price, high to low" },
  { value: "title:asc", label: "Name, A–Z" },
];

const ShopPage = () => {
  const [params, setParams] = useSearchParams();
  const category = Number(params.get("category")) || undefined;
  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? "createdAt:desc";
  const page = Number(params.get("page")) || 1;

  const { data: categories } = useGetCategoriesQuery();
  const { data, isLoading, isFetching } = useGetProductsQuery({ category, q: q || undefined, sort, page, pageSize: 12 });

  const update = (next: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, String(v)) : p.delete(k)));
    if (!("page" in next)) p.delete("page");
    setParams(p);
    if ("page" in next) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const current = categories?.data.find((c) => c.id === category);
  const total = data?.meta.pagination.total;
  const count = total !== undefined ? `${total} ${total === 1 ? "piece" : "pieces"}` : " ";
  const title = current?.attributes.title ?? (q ? `Results for “${q}”` : "Shop all");

  return (
    <Wrap>
      <PageHeader
        title={title}
        crumbs={[{ label: "Home", to: "/" }, { label: "Shop", to: current || q ? "/products" : undefined }, ...(current ? [{ label: current.attributes.title }] : [])]}
        description={current ? `Everything in ${current.attributes.title.toLowerCase()}, newest first.` : "The full edit: clothing, shoes and accessories."}
      />

      <Flex
        position="sticky"
        top={{ base: 14, md: 20, lg: "125px" }}
        zIndex={5}
        bg="canvas"
        borderY="1px solid"
        borderColor="line"
        align="center"
        gap={4}
        py={2.5}
        mb={{ base: 6, md: 10 }}
      >
        <HStack spacing={1} overflowX="auto" flex={1} sx={{ scrollbarWidth: "none" }} mx={-2} px={2} display={{ base: "flex", lg: "none" }}>
          {[{ id: undefined, attributes: { title: "All" } }, ...(categories?.data ?? [])].map((c) => {
            const active = c.id === category;
            return (
              <Button key={c.id ?? "all"} size="sm" variant={active ? "solid" : "ghost"} onClick={() => update({ category: c.id })} flexShrink={0} fontWeight={active ? 600 : 500}>
                {c.attributes.title}
              </Button>
            );
          })}
        </HStack>
        {/* the header already lists collections on desktop */}
        <Text flex={1} fontSize="sm" color="muted" display={{ base: "none", lg: "block" }}>
          {count}
        </Text>
        <Select size="sm" value={sort} onChange={(e) => update({ sort: e.target.value })} w={{ base: "140px", md: "200px" }} flexShrink={0} aria-label="Sort products" h={9}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
      </Flex>

      <Flex justify="space-between" align="center" mb={6} minH={6} display={{ base: "flex", lg: q ? "flex" : "none" }}>
        <Text fontSize="sm" color="muted" visibility={{ lg: "hidden" }}>
          {count}
        </Text>
        {q && (
          <Button size="sm" variant="outline" rightIcon={<FiX />} onClick={() => update({ q: undefined })} h={8}>
            “{q}”
          </Button>
        )}
      </Flex>

      {!isLoading && data?.data.length === 0 ? (
        <EmptyState
          icon={<FiSearch />}
          title="No pieces found"
          text="Try another category or clear your search."
          action={<Button onClick={() => setParams({})}>Clear filters</Button>}
        />
      ) : (
        <Box opacity={isFetching && !isLoading ? 0.55 : 1} transition="opacity .2s">
          <ProductGrid products={data?.data} isLoading={isLoading} skeletons={12} />
        </Box>
      )}

      <Box mt={{ base: 12, md: 16 }}>
        <Pagination page={page} pageCount={data?.meta.pagination.pageCount ?? 1} onChange={(p) => update({ page: p })} />
      </Box>
    </Wrap>
  );
};

export default ShopPage;
