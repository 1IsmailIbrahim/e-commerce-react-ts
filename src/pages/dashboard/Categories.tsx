import {
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Skeleton,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCreateCategoryMutation, useDeleteCategoryMutation, useGetCategoriesQuery, useGetProductsQuery, useUpdateCategoryMutation } from "@/app/api";
import { ICategory } from "@/interfaces";
import { getErrorMessage } from "@/lib/format";
import { DashHeader, Panel } from "@/components/dashboard/ui";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";

const DashboardCategories = () => {
  const toast = useToast();
  const { data, isLoading } = useGetCategoriesQuery();
  const { data: products } = useGetProductsQuery({ pageSize: 100 });
  const [create, { isLoading: creating }] = useCreateCategoryMutation();
  const [update, { isLoading: updating }] = useUpdateCategoryMutation();
  const [remove, { isLoading: removing }] = useDeleteCategoryMutation();
  const [editing, setEditing] = useState<ICategory | "new" | null>(null);
  const [deleting, setDeleting] = useState<ICategory | null>(null);
  const [title, setTitle] = useState("");
  const [touched, setTouched] = useState(false);

  const count = (id: number) => products?.data.filter((p) => p.attributes.categories.data.some((c) => c.id === id)).length ?? 0;

  const open = (c: ICategory | "new") => {
    setEditing(c);
    setTitle(c === "new" ? "" : c.attributes.title);
    setTouched(false);
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!title.trim()) return;
    const body = new FormData();
    body.append("data", JSON.stringify({ title: title.trim() }));
    try {
      if (editing === "new") await create(body).unwrap();
      else if (editing) await update({ id: editing.id, body }).unwrap();
      toast({ title: editing === "new" ? "Category added" : "Category renamed", status: "success", duration: 2500 });
      setEditing(null);
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't save the category"), status: "error" });
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await remove(deleting.id).unwrap();
      toast({ title: `Deleted “${deleting.attributes.title}”`, status: "success", duration: 2500 });
    } catch (err) {
      toast({ title: getErrorMessage(err), status: "error" });
    }
    setDeleting(null);
  };

  return (
    <>
      <DashHeader title="Categories" description="Collections shown in the store menu and filters.">
        <Button leftIcon={<FiPlus />} onClick={() => open("new")}>
          New category
        </Button>
      </DashHeader>

      <Panel>
        <Stack spacing={0}>
          {isLoading
            ? Array.from({ length: 5 }, (_, i) => <Skeleton key={i} h={16} m={1} />)
            : data?.data.map((c) => (
                <Flex key={c.id} align="center" gap={4} px={5} py={4} borderTop="1px solid" borderColor="line" _first={{ borderTop: "none" }} role="group" _hover={{ bg: "surface" }}>
                  <Flex boxSize={10} bg="surface" _groupHover={{ bg: "canvas" }} align="center" justify="center" fontFamily="heading" fontWeight={600} flexShrink={0}>
                    {c.attributes.title[0]}
                  </Flex>
                  <Text fontWeight={500} flex={1} noOfLines={1}>
                    {c.attributes.title}
                  </Text>
                  <Text as={Link} to={`/products?category=${c.id}`} fontSize="sm" color="muted" _hover={{ color: "fg", textDecoration: "underline" }} whiteSpace="nowrap">
                    {count(c.id)} {count(c.id) === 1 ? "product" : "products"}
                  </Text>
                  <Flex gap={1}>
                    <IconButton variant="ghost" size="sm" aria-label={`Rename ${c.attributes.title}`} icon={<FiEdit2 size={15} />} onClick={() => open(c)} />
                    <IconButton variant="ghost" size="sm" aria-label={`Delete ${c.attributes.title}`} icon={<FiTrash2 size={15} />} color="muted" _hover={{ color: "sale" }} onClick={() => setDeleting(c)} />
                  </Flex>
                </Flex>
              ))}
        </Stack>
      </Panel>

      <Modal isOpen={!!editing} onClose={() => setEditing(null)} isCentered size="md">
        <ModalOverlay />
        <ModalContent as="form" onSubmit={save} noValidate mx={4}>
          <ModalHeader fontSize="lg">{editing === "new" ? "New category" : "Rename category"}</ModalHeader>
          <ModalBody>
            <FormControl isInvalid={touched && !title.trim()}>
              <FormLabel fontSize="sm">Name</FormLabel>
              <Input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Knitwear" />
              <FormErrorMessage fontSize="xs">Give it a name</FormErrorMessage>
            </FormControl>
          </ModalBody>
          <ModalFooter gap={2}>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={creating || updating}>
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <ConfirmDialog isOpen={!!deleting} title={`Delete “${deleting?.attributes.title}”?`} busy={removing} onConfirm={confirmDelete} onClose={() => setDeleting(null)}>
        Products in this category stay in the catalogue, they just won't be listed under it anymore.
      </ConfirmDialog>
    </>
  );
};

export default DashboardCategories;
