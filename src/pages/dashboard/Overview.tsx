import { Box, Button, Flex, Grid, Image, SimpleGrid, Skeleton, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useGetCategoriesQuery, useGetProductsQuery, useGetUsersQuery } from "@/app/api";
import { formatDate, formatPrice, thumbOf } from "@/lib/format";
import { useSession } from "@/lib/session";
import { DashHeader, Panel } from "@/components/dashboard/ui";

const Stat = ({ label, value, hint }: { label: string; value?: string | number; hint: string }) => (
  <Panel p={5}>
    <Text fontSize="sm" color="muted">
      {label}
    </Text>
    {value === undefined ? <Skeleton h={8} w="50%" mt={3} /> : (
      <Text fontFamily="heading" fontSize="3xl" fontWeight={600} mt={2} sx={{ fontVariantNumeric: "tabular-nums", fontStretch: "110%" }}>
        {value}
      </Text>
    )}
    <Text fontSize="xs" color="muted" mt={1}>
      {hint}
    </Text>
  </Panel>
);

const Overview = () => {
  const { user } = useSession();
  const { data: products } = useGetProductsQuery({ pageSize: 100 });
  const { data: categories } = useGetCategoriesQuery();
  const { data: users } = useGetUsersQuery();

  const list = products?.data ?? [];
  const value = list.reduce((n, p) => n + p.attributes.price * p.attributes.stock, 0);
  const units = list.reduce((n, p) => n + p.attributes.stock, 0);
  const low = [...list].filter((p) => p.attributes.stock <= 10).sort((a, b) => a.attributes.stock - b.attributes.stock);
  const customers = users?.filter((u) => !u.admin) ?? [];
  const perCat = (categories?.data ?? [])
    .map((c) => ({ ...c, count: list.filter((p) => p.attributes.categories.data.some((x) => x.id === c.id)).length }))
    .sort((a, b) => b.count - a.count);
  const maxCount = Math.max(1, ...perCat.map((c) => c.count));

  return (
    <>
      <DashHeader title={`Hello, ${user?.username.split(" ")[0] ?? "there"}`} description="A quick look at the catalogue and who's shopping." />

      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={4}>
        <Stat label="Products" value={products?.meta.pagination.total} hint={`${units.toLocaleString()} units in stock`} />
        <Stat label="Stock value" value={products ? formatPrice(value) : undefined} hint="At current retail prices" />
        <Stat label="Categories" value={categories?.data.length} hint="Shown in the store menu" />
        <Stat label="Customers" value={users ? customers.length : undefined} hint="Registered accounts" />
      </SimpleGrid>

      <Grid templateColumns={{ base: "1fr", xl: "minmax(0, 1.4fr) minmax(0, 1fr)" }} gap={4} mt={4}>
        <Panel title="Products per category">
          <Stack spacing={4} p={5}>
            {perCat.length === 0
              ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} h={5} />)
              : perCat.map((c) => (
                  <Grid key={c.id} templateColumns="110px 1fr 32px" alignItems="center" gap={4} fontSize="sm">
                    <Text noOfLines={1}>{c.attributes.title}</Text>
                    <Box h={2} bg="surface">
                      <Box h="full" bg="fg" w={`${(c.count / maxCount) * 100}%`} transition="width .4s ease" />
                    </Box>
                    <Text textAlign="right" color="muted" sx={{ fontVariantNumeric: "tabular-nums" }}>
                      {c.count}
                    </Text>
                  </Grid>
                ))}
          </Stack>
        </Panel>

        <Panel
          title="Running low"
          action={
            <Button as={Link} to="/dashboard/products" variant="link" size="sm" rightIcon={<FiArrowRight />} textDecoration="none" fontSize="xs">
              Manage
            </Button>
          }
        >
          {low.length === 0 && products ? (
            <Text p={5} fontSize="sm" color="muted">
              Everything is well stocked.
            </Text>
          ) : (
            <Stack spacing={0}>
              {low.slice(0, 6).map((p) => (
                <Flex key={p.id} align="center" gap={3} px={5} py={3} borderTop="1px solid" borderColor="line" _first={{ borderTop: "none" }}>
                  <Box bg="surface" boxSize={10} flexShrink={0}>
                    <Image src={thumbOf(p)} alt="" w="full" h="full" objectFit="contain" p={1} />
                  </Box>
                  <Text fontSize="sm" flex={1} noOfLines={1}>
                    {p.attributes.title}
                  </Text>
                  <Text fontSize="xs" fontWeight={600} color={p.attributes.stock <= 5 ? "sale" : "muted"} sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {p.attributes.stock} left
                  </Text>
                </Flex>
              ))}
            </Stack>
          )}
        </Panel>
      </Grid>

      <Panel title="Newest customers" mt={4}>
        <Stack spacing={0}>
          {[...customers]
            .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
            .slice(0, 5)
            .map((u) => (
              <Flex key={u.id} align="center" justify="space-between" gap={4} px={5} py={3} borderTop="1px solid" borderColor="line" _first={{ borderTop: "none" }} fontSize="sm">
                <Text fontWeight={500} noOfLines={1}>
                  {u.username}
                </Text>
                <Text color="muted" display={{ base: "none", md: "block" }} flex={1} noOfLines={1}>
                  {u.email}
                </Text>
                <Text color="muted" fontSize="xs">
                  {formatDate(u.createdAt)}
                </Text>
              </Flex>
            ))}
        </Stack>
      </Panel>
    </>
  );
};

export default Overview;
