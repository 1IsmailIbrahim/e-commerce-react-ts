import { Avatar, Flex, Input, InputGroup, InputLeftElement, Skeleton, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useGetUsersQuery } from "@/app/api";
import { formatDate } from "@/lib/format";
import { DashHeader, Panel } from "@/components/dashboard/ui";

const DashboardCustomers = () => {
  const { data, isLoading } = useGetUsersQuery();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const rows = (data ?? [])
    .filter((u) => !term || u.username.toLowerCase().includes(term) || u.email.toLowerCase().includes(term))
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

  return (
    <>
      <DashHeader title="Customers" description={`${data?.filter((u) => !u.admin).length ?? "…"} registered shoppers.`}>
        <InputGroup w={{ base: "full", md: "280px" }}>
          <InputLeftElement h="44px" color="muted" pointerEvents="none">
            <FiSearch />
          </InputLeftElement>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" bg="canvas" />
        </InputGroup>
      </DashHeader>

      <Panel>
        <TableContainer>
          <Table>
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th isNumeric>Joined</Th>
              </Tr>
            </Thead>
            <Tbody>
              {isLoading
                ? Array.from({ length: 6 }, (_, i) => (
                    <Tr key={i}>
                      <Td colSpan={4}>
                        <Skeleton h={8} />
                      </Td>
                    </Tr>
                  ))
                : rows.map((u) => (
                    <Tr key={u.id} _hover={{ bg: "surface" }}>
                      <Td>
                        <Flex align="center" gap={3}>
                          <Avatar name={u.username} size="sm" bg="surface" color="fg" fontWeight={600} />
                          <Text fontWeight={500}>{u.username}</Text>
                        </Flex>
                      </Td>
                      <Td color="muted">{u.email}</Td>
                      <Td>
                        <Text as="span" fontSize="xs" fontWeight={600} letterSpacing="0.06em" textTransform="uppercase" color={u.admin ? "fg" : "muted"}>
                          {u.admin ? "Admin" : "Customer"}
                        </Text>
                      </Td>
                      <Td isNumeric color="muted">
                        {formatDate(u.createdAt)}
                      </Td>
                    </Tr>
                  ))}
            </Tbody>
          </Table>
        </TableContainer>
      </Panel>
    </>
  );
};

export default DashboardCustomers;
