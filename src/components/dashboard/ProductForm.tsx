import { Box, Button, Checkbox, Flex, FormControl, FormErrorMessage, FormLabel, Image, Input, SimpleGrid, Stack, Text, Textarea, Wrap, WrapItem } from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { FiImage } from "react-icons/fi";
import { useGetCategoriesQuery } from "@/app/api";
import { IProduct } from "@/interfaces";
import { thumbOf } from "@/lib/format";

interface Props {
  product?: IProduct;
  busy?: boolean;
  onSubmit: (body: FormData) => void;
  onCancel: () => void;
}

const ProductForm = ({ product, busy, onSubmit, onCancel }: Props) => {
  const { data: categories } = useGetCategoriesQuery();
  const a = product?.attributes;
  const [v, setV] = useState({
    title: a?.title ?? "",
    description: a?.description ?? "",
    price: a ? String(a.price) : "",
    stock: a ? String(a.stock) : "",
  });
  const [cats, setCats] = useState<number[]>(a?.categories.data.map((c) => c.id) ?? []);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(product ? thumbOf(product) : "");
  const [touched, setTouched] = useState(false);

  const bad = {
    title: touched && !v.title.trim(),
    price: touched && !(Number(v.price) > 0),
    stock: touched && (v.stock === "" || Number(v.stock) < 0),
    image: touched && !product && !file,
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!v.title.trim() || !(Number(v.price) > 0) || v.stock === "" || Number(v.stock) < 0 || (!product && !file)) return;
    const body = new FormData();
    body.append(
      "data",
      JSON.stringify({ title: v.title.trim(), description: v.description.trim(), price: Number(v.price), stock: Number(v.stock), categories: cats })
    );
    if (file) body.append("files.thumbnail", file);
    onSubmit(body);
  };

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  return (
    <Flex as="form" onSubmit={submit} noValidate direction="column" h="full">
      <Stack spacing={6} flex={1} overflowY="auto" p={6}>
        <FormControl isInvalid={bad.image}>
          <FormLabel fontSize="sm">Image</FormLabel>
          <Flex gap={4} align="center">
            <Box as="label" cursor="pointer" boxSize="104px" bg="surface" border="1px dashed" borderColor={bad.image ? "sale" : "line"} display="flex" alignItems="center" justifyContent="center" flexShrink={0} _hover={{ borderColor: "muted" }}>
              {preview ? <Image src={preview} alt="" w="full" h="full" objectFit="contain" p={2} /> : <FiImage size={22} color="var(--chakra-colors-muted)" />}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setFile(f);
                    setPreview(URL.createObjectURL(f));
                  }
                }}
              />
            </Box>
            <Text fontSize="xs" color="muted">
              Click to {preview ? "replace" : "upload"}. Square photos on a plain background work best.
            </Text>
          </Flex>
          <FormErrorMessage fontSize="xs">Add a product image</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={bad.title}>
          <FormLabel fontSize="sm">Title</FormLabel>
          <Input value={v.title} onChange={set("title")} />
          <FormErrorMessage fontSize="xs">Required</FormErrorMessage>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm">Description</FormLabel>
          <Textarea value={v.description} onChange={set("description")} rows={5} resize="none" />
        </FormControl>

        <SimpleGrid columns={2} spacing={4}>
          <FormControl isInvalid={bad.price}>
            <FormLabel fontSize="sm">Price (USD)</FormLabel>
            <Input type="number" min={0} value={v.price} onChange={set("price")} />
            <FormErrorMessage fontSize="xs">Enter a price</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={bad.stock}>
            <FormLabel fontSize="sm">Stock</FormLabel>
            <Input type="number" min={0} value={v.stock} onChange={set("stock")} />
            <FormErrorMessage fontSize="xs">Enter a quantity</FormErrorMessage>
          </FormControl>
        </SimpleGrid>

        <FormControl>
          <FormLabel fontSize="sm">Categories</FormLabel>
          <Wrap spacing={2}>
            {categories?.data.map((c) => {
              const on = cats.includes(c.id);
              return (
                <WrapItem key={c.id}>
                  <Checkbox
                    isChecked={on}
                    onChange={() => setCats(on ? cats.filter((x) => x !== c.id) : [...cats, c.id])}
                    border="1px solid"
                    borderColor={on ? "fg" : "line"}
                    px={3}
                    py={2}
                    size="sm"
                  >
                    {c.attributes.title}
                  </Checkbox>
                </WrapItem>
              );
            })}
          </Wrap>
        </FormControl>
      </Stack>

      <Flex gap={3} p={5} borderTop="1px solid" borderColor="line">
        <Button type="submit" flex={1} isLoading={busy}>
          {product ? "Save changes" : "Create product"}
        </Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </Flex>
    </Flex>
  );
};

export default ProductForm;
