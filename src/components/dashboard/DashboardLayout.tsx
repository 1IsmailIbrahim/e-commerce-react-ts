import { Avatar, Box, Button, Drawer, DrawerContent, DrawerOverlay, Flex, IconButton, Stack, Text, useDisclosure } from "@chakra-ui/react";
import { useEffect } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiBarChart2, FiGrid, FiLogOut, FiMenu, FiPackage, FiUsers } from "react-icons/fi";
import { clearSession, useSession } from "@/lib/session";
import Logo from "@/components/ui/Logo";
import ColorModeToggle from "@/components/ui/ColorModeToggle";
import DemoBar from "@/components/layout/DemoBar";

const links = [
  { to: "/dashboard", label: "Overview", icon: FiBarChart2, end: true },
  { to: "/dashboard/products", label: "Products", icon: FiPackage },
  { to: "/dashboard/categories", label: "Categories", icon: FiGrid },
  { to: "/dashboard/customers", label: "Customers", icon: FiUsers },
];

const Sidebar = () => {
  const { user } = useSession();
  const navigate = useNavigate();
  return (
    <Flex direction="column" h="full" bg="canvas">
      <Flex h={16} align="center" gap={3} px={6} borderBottom="1px solid" borderColor="line">
        <Logo to="/dashboard" fontSize="lg" />
        <Text fontSize="2xs" fontWeight={600} letterSpacing="0.12em" textTransform="uppercase" color="muted" border="1px solid" borderColor="line" px={1.5} py={0.5}>
          Admin
        </Text>
      </Flex>
      <Stack as="nav" spacing={0.5} p={3} flex={1}>
        {links.map(({ to, label, icon: Icon, end }) => (
          <Flex
            key={to}
            as={NavLink}
            to={to}
            end={end}
            align="center"
            gap={3}
            px={3}
            h={10}
            fontSize="sm"
            fontWeight={500}
            color="muted"
            _hover={{ color: "fg", bg: "surface" }}
            _activeLink={{ color: "fg", bg: "surface", fontWeight: 600 }}
          >
            <Icon size={16} />
            {label}
          </Flex>
        ))}
        <Flex as={Link} to="/" align="center" gap={3} px={3} h={10} fontSize="sm" color="muted" _hover={{ color: "fg", bg: "surface" }} mt={2}>
          <FiArrowUpRight size={16} />
          View store
        </Flex>
      </Stack>
      <Flex align="center" gap={3} p={4} borderTop="1px solid" borderColor="line">
        <Avatar name={user?.username} size="sm" bg="fg" color="canvas" />
        <Box flex={1} minW={0}>
          <Text fontSize="sm" fontWeight={600} noOfLines={1}>
            {user?.username}
          </Text>
          <Text fontSize="xs" color="muted" noOfLines={1}>
            {user?.email}
          </Text>
        </Box>
        <IconButton
          variant="ghost"
          size="sm"
          aria-label="Sign out"
          icon={<FiLogOut size={15} />}
          onClick={() => {
            clearSession();
            navigate("/");
          }}
        />
      </Flex>
    </Flex>
  );
};

const DashboardLayout = () => {
  const menu = useDisclosure();
  const { pathname } = useLocation();
  useEffect(() => menu.onClose(), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Flex direction="column" minH="100vh" bg="surface">
      <DemoBar />
      <Flex flex={1}>
        <Box as="aside" w="248px" flexShrink={0} display={{ base: "none", lg: "block" }} borderRight="1px solid" borderColor="line" position="sticky" top={0} h="100vh">
          <Sidebar />
        </Box>
        <Box flex={1} minW={0}>
          <Flex as="header" h={16} align="center" gap={3} px={{ base: 4, md: 8 }} bg="canvas" borderBottom="1px solid" borderColor="line" position="sticky" top={0} zIndex={10}>
            <IconButton display={{ base: "inline-flex", lg: "none" }} variant="ghost" size="sm" aria-label="Open menu" icon={<FiMenu size={18} />} onClick={menu.onOpen} />
            <Logo to="/dashboard" fontSize="md" display={{ base: "block", lg: "none" }} />
            <Flex ml="auto" align="center" gap={1}>
              <Button as={Link} to="/" variant="ghost" size="sm" rightIcon={<FiArrowUpRight />} display={{ base: "none", sm: "inline-flex" }}>
                View store
              </Button>
              <ColorModeToggle />
            </Flex>
          </Flex>
          <Box as="main" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }} maxW="1280px">
            <Outlet />
          </Box>
        </Box>
      </Flex>
      <Drawer isOpen={menu.isOpen} onClose={menu.onClose} placement="left" size="xs">
        <DrawerOverlay />
        <DrawerContent>
          <Sidebar />
        </DrawerContent>
      </Drawer>
      <ScrollRestoration />
    </Flex>
  );
};

export default DashboardLayout;
