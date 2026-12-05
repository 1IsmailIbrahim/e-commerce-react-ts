import { Box, Flex, Image, Input, InputGroup, InputLeftElement, Modal, ModalBody, ModalContent, ModalOverlay, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { useGetProductsQuery } from "@/app/api";
import { formatPrice, thumbOf } from "@/lib/format";

const SearchDialog = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setQ(term.trim()), 250);
    return () => clearTimeout(t);
  }, [term]);

  useEffect(() => {
    if (!isOpen) setTerm("");
  }, [isOpen]);

  const { data, isFetching } = useGetProductsQuery({ q, pageSize: 6 }, { skip: !q });
  const results = q ? (data?.data ?? []) : [];

  const submit = () => {
    if (!term.trim()) return;
    onClose();
    navigate(`/products?q=${encodeURIComponent(term.trim())}`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" motionPreset="slideInTop">
      <ModalOverlay />
      <ModalContent mt={{ base: 0, md: 20 }} mx={{ base: 0, md: 4 }}>
        <ModalBody p={0}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none" color="muted" h={16} w={14}>
              <FiSearch />
            </InputLeftElement>
            <Input
              autoFocus
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Search dresses, shoes, bags…"
              h={16}
              pl={14}
              border="none"
              borderBottom="1px solid"
              borderColor="line"
              _focusVisible={{ borderColor: "line" }}
              fontSize="md"
            />
            {isFetching && <Spinner size="sm" position="absolute" right={5} top={6} color="muted" />}
          </InputGroup>

          {q && !isFetching && results.length === 0 && (
            <Text px={6} py={10} color="muted" fontSize="sm" textAlign="center">
              Nothing matches “{q}”.
            </Text>
          )}

          {results.length > 0 && (
            <Box py={2}>
              {results.map((p) => (
                <Flex key={p.id} as={Link} to={`/product/${p.id}`} onClick={onClose} align="center" gap={4} px={5} py={2.5} _hover={{ bg: "surface" }}>
                  <Box bg="surface" boxSize={12} flexShrink={0}>
                    <Image src={thumbOf(p)} alt="" w="full" h="full" objectFit="contain" p={1} />
                  </Box>
                  <Text fontSize="sm" flex={1} noOfLines={1}>
                    {p.attributes.title}
                  </Text>
                  <Text fontSize="sm" fontWeight={600}>
                    {formatPrice(p.attributes.price)}
                  </Text>
                </Flex>
              ))}
              <Flex as="button" onClick={submit} w="full" align="center" justify="space-between" px={5} py={3.5} mt={1} borderTop="1px solid" borderColor="line" fontSize="sm" fontWeight={600} _hover={{ bg: "surface" }}>
                See all results
                <FiArrowRight />
              </Flex>
            </Box>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default SearchDialog;
