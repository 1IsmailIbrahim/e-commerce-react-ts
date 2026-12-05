import { Button, Flex, IconButton, Text } from "@chakra-ui/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const pagesFor = (page: number, count: number) => {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const set = new Set([1, count, page - 1, page, page + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
};

const Pagination = ({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (p: number) => void }) => {
  if (pageCount <= 1) return null;
  return (
    <Flex as="nav" aria-label="Pagination" justify="center" align="center" gap={1}>
      <IconButton variant="ghost" size="sm" aria-label="Previous page" icon={<FiChevronLeft />} isDisabled={page <= 1} onClick={() => onChange(page - 1)} />
      {pagesFor(page, pageCount).map((p, i) =>
        p === "…" ? (
          <Text key={`gap-${i}`} w={9} textAlign="center" color="muted">
            …
          </Text>
        ) : (
          <Button key={p} size="sm" w={9} px={0} variant={p === page ? "solid" : "ghost"} onClick={() => onChange(p)} aria-current={p === page ? "page" : undefined}>
            {p}
          </Button>
        )
      )}
      <IconButton variant="ghost" size="sm" aria-label="Next page" icon={<FiChevronRight />} isDisabled={page >= pageCount} onClick={() => onChange(page + 1)} />
    </Flex>
  );
};

export default Pagination;
