import {
  Box,
  Button,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Skeleton,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { useCreateProductMutation, useDeleteProductMutation, useGetCategoriesQuery, useGetProductsQuery, useUpdateProductMutation } from "@/app/api";
import { IProduct } from "@/interfaces";
import { formatPrice, getErrorMessage, thumbOf } from "@/lib/format";
import { DashHeader, Panel } from "@/components/dashboard/ui";
import ProductForm from "@/components/dashboard/ProductForm";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";
import Pagination from "@/components/ui/Pagination";

const DashboardProducts = () => {
  const toast = useToast();
  const [term, setTerm] = useState("");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<number | undefined>();
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<IProduct | "new" | null>(null);
  const [deleting, setDeleting] = useState<IProduct | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setQ(term.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [term]);

  const { data, isLoading, isFetching } = useGetProductsQuery({ q: q || undefined, category, page, pageSize: 10, sort: "createdAt:desc" });
  const { data: categories } = useGetCategoriesQuery();
  const [create, { isLoading: creating }] = useCreateProductMutation();
  const [update, { isLoading: updating }] = useUpdateProductMutation();
  const [remove, { isLoading: removing }] = useDeleteProductMutation();

  const save = async (body: FormData) => {
    try {
      if (editing === "new") await create(body).unwrap();
      else if (editing) await update({ id: editing.id, body }).unwrap();
      toast({ title: editing === "new" ? "Product created" : "Changes saved", status: "success", duration: 2500 });
      setEditing(null);
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't save the product"), status: "error" });
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await remove(deleting.id).unwrap();
      toast({ title: `Deleted “${deleting.attributes.title}”`, status: "success", duration: 2500 });
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't delete the product"), status: "error" });
    }
    setDeleting(null);
  };

  return (
    <>
      <DashHeader title="Products" description={`${data?.meta.pagination.total ?? "…"} products in the catalogue.`}>
        <Button leftIcon={<FiPlus />} onClick={() => setEditing("new")}>
          New product
        </Button>
      </DashHeader>

      <Flex gap={3} mb={4} direction={{ base: "column", sm: "row" }}>
        <InputGroup maxW={{ sm: "320px" }}>
          <InputLeftElement h="44px" color="muted" pointerEvents="none">
            <FiSearch />
          </InputLeftElement>
          <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search by title" bg="canvas" />
        </InputGroup>
        <Select
          maxW={{ sm: "220px" }}
          bg="canvas"
          value={category ?? ""}
          onChange={(e) => {
            setCategory(Number(e.target.value) || undefined);
            setPage(1);
          }}
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {categories?.data.map((c) => (
            <option key={c.id} value={c.id}>
              {c.attributes.title}
            </option>
          ))}
        </Select>
      </Flex>

      <Panel>
        <TableContainer opacity={isFetching && !isLoading ? 0.6 : 1} transition="opacity .2s">
          <Table size="md">
            <Thead>
              <Tr>
                <Th>Product</Th>
                <Th>Categories</Th>
                <Th isNumeric>Price</Th>
                <Th isNumeric>Stock</Th>
                <Th w="1%" />
              </Tr>
            </Thead>
            <Tbody>
              {isLoading
                ? Array.from({ length: 6 }, (_, i) => (
                    <Tr key={i}>
                      <Td colSpan={5}>
                        <Skeleton h={10} />
                      </Td>
                    </Tr>
                  ))
                : data?.data.map((p) => (
                    <Tr key={p.id} _hover={{ bg: "surface" }}>
                      <Td>
                        <Flex align="center" gap={3}>
                          <Box bg="surface" boxSize={12} flexShrink={0}>
                            <Image src={thumbOf(p)} alt="" w="full" h="full" objectFit="contain" p={1} />
                          </Box>
                          <Text as={Link} to={`/product/${p.id}`} fontWeight={500} maxW="260px" isTruncated _hover={{ textDecoration: "underline" }}>
                            {p.attributes.title}
                          </Text>
                        </Flex>
                      </Td>
                      <Td color="muted">{p.attributes.categories.data.map((c) => c.attributes.title).join(", ") || "—"}</Td>
                      <Td isNumeric sx={{ fontVariantNumeric: "tabular-nums" }}>
                        {formatPrice(p.attributes.price)}
                      </Td>
                      <Td isNumeric>
                        <Text as="span" color={p.attributes.stock === 0 ? "muted" : p.attributes.stock <= 5 ? "sale" : "fg"} fontWeight={p.attributes.stock <= 5 ? 600 : 400} sx={{ fontVariantNumeric: "tabular-nums" }}>
                          {p.attributes.stock === 0 ? "Sold out" : p.attributes.stock}
                        </Text>
                      </Td>
                      <Td>
                        <Flex gap={1} justify="flex-end">
                          <IconButton variant="ghost" size="sm" aria-label={`Edit ${p.attributes.title}`} icon={<FiEdit2 size={15} />} onClick={() => setEditing(p)} />
                          <IconButton variant="ghost" size="sm" aria-label={`Delete ${p.attributes.title}`} icon={<FiTrash2 size={15} />} color="muted" _hover={{ color: "sale", bg: "surface" }} onClick={() => setDeleting(p)} />
                        </Flex>
                      </Td>
                    </Tr>
                  ))}
              {!isLoading && data?.data.length === 0 && (
                <Tr>
                  <Td colSpan={5} textAlign="center" py={12} color="muted">
                    No products match.
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Panel>

      <Box mt={6}>
        <Pagination page={page} pageCount={data?.meta.pagination.pageCount ?? 1} onChange={setPage} />
      </Box>

      <Drawer isOpen={!!editing} onClose={() => setEditing(null)} placement="right" size="md">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton top={4} borderRadius={0} />
          <DrawerHeader borderBottom="1px solid" borderColor="line" fontSize="md">
            {editing === "new" ? "New product" : "Edit product"}
          </DrawerHeader>
          {editing && (
            <ProductForm
              key={editing === "new" ? "new" : editing.id}
              product={editing === "new" ? undefined : editing}
              busy={creating || updating}
              onSubmit={save}
              onCancel={() => setEditing(null)}
            />
          )}
        </DrawerContent>
      </Drawer>

      <ConfirmDialog isOpen={!!deleting} title="Delete this product?" busy={removing} onConfirm={confirmDelete} onClose={() => setDeleting(null)}>
        “{deleting?.attributes.title}” will be removed from the store. This can't be undone.
      </ConfirmDialog>
    </>
  );
};

export default DashboardProducts;
