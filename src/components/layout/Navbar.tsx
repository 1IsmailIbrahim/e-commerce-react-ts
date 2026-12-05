import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Grid,
  HStack,
  IconButton,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { ReactNode, useEffect } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { FiMenu, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { useGetCategoriesQuery } from "@/app/api";
import { openCart } from "@/app/uiSlice";
import { selectCartCount, useAppDispatch, useAppSelector } from "@/app/store";
import { useSession } from "@/lib/session";
import Wrap from "@/components/ui/Wrap";
import Logo from "@/components/ui/Logo";
import ColorModeToggle from "@/components/ui/ColorModeToggle";
import AccountMenu from "./AccountMenu";
import SearchDialog from "./SearchDialog";

const caps = {
  fontSize: "xs",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
};

// small uppercase text link used on both sides of the wordmark
const TextLink = ({ to, onClick, children, end }: { to?: string; onClick?: () => void; children: ReactNode; end?: boolean }) => {
  const style = {
    ...caps,
    py: 1,
    borderBottom: "1px solid transparent",
    transition: "border-color .2s",
    _hover: { borderColor: "fg" },
  };
  return to ? (
    <Box as={NavLink} to={to} end={end} {...style} _activeLink={{ borderColor: "fg" }}>
      {children}
    </Box>
  ) : (
    <Box as="button" onClick={onClick} {...style}>
      {children}
    </Box>
  );
};

const Navbar = () => {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCartCount);
  const { isLoggedIn } = useSession();
  const { data: categories } = useGetCategoriesQuery();
  const search = useDisclosure();
  const menu = useDisclosure();
  const { pathname, search: qs } = useLocation();
  const [params] = useSearchParams();
  const activeCat = pathname === "/products" ? Number(params.get("category")) || 0 : -1;

  useEffect(() => menu.onClose(), [pathname, qs]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        search.onOpen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [search]);

  const bag = () => dispatch(openCart());

  return (
    <Box as="header" position="sticky" top={0} zIndex={20} bg="canvas" borderBottom="1px solid" borderColor="line">
      <Wrap>
        <Grid templateColumns="1fr auto 1fr" alignItems="center" h={{ base: 14, md: 20 }}>
          {/* left */}
          <HStack spacing={8}>
            <HStack spacing={0} ml={-2} display={{ base: "flex", lg: "none" }}>
              <IconButton variant="ghost" size="sm" aria-label="Open menu" icon={<FiMenu size={19} />} onClick={menu.onOpen} />
              <IconButton variant="ghost" size="sm" aria-label="Search" icon={<FiSearch size={18} />} onClick={search.onOpen} />
            </HStack>
            <HStack as="nav" spacing={8} display={{ base: "none", lg: "flex" }}>
              <TextLink to="/products" end>
                Shop
              </TextLink>
              <TextLink to="/about">About</TextLink>
              <TextLink onClick={search.onOpen}>Search</TextLink>
            </HStack>
          </HStack>

          {/* centre */}
          <Logo fontSize={{ base: "xl", md: "3xl" }} letterSpacing={{ base: "0.24em", md: "0.3em" }} mr={{ base: "-0.24em", md: "-0.3em" }} />

          {/* right */}
          <HStack spacing={{ base: 0, lg: 7 }} justify="flex-end">
            <Flex display={{ base: "none", lg: "flex" }}>
              {isLoggedIn ? <AccountMenu variant="text" /> : <TextLink to="/login">Sign in</TextLink>}
            </Flex>
            <Flex display={{ base: "none", lg: "flex" }}>
              <TextLink onClick={bag}>
                Bag <Text as="span" sx={{ fontVariantNumeric: "tabular-nums" }}>({count})</Text>
              </TextLink>
            </Flex>
            <Box display={{ base: "block", lg: "none" }}>
              {isLoggedIn ? <AccountMenu /> : <IconButton as={Link} to="/login" variant="ghost" size="sm" aria-label="Sign in" icon={<FiUser size={18} />} />}
            </Box>
            <Box ml={{ lg: -3 }} mr={{ base: 0, lg: -2 }}>
              <ColorModeToggle />
            </Box>
            <IconButton
              display={{ base: "inline-flex", lg: "none" }}
              variant="ghost"
              size="sm"
              mr={-2}
              aria-label={`Bag, ${count} items`}
              onClick={bag}
              icon={
                <Box position="relative">
                  <FiShoppingBag size={18} />
                  {count > 0 && (
                    <Flex position="absolute" top="-7px" right="-9px" minW="16px" h="16px" px={1} bg="fg" color="canvas" fontSize="10px" fontWeight={700} align="center" justify="center">
                      {count}
                    </Flex>
                  )}
                </Box>
              }
            />
          </HStack>
        </Grid>
      </Wrap>

      {/* collections row */}
      <Box borderTop="1px solid" borderColor="line" display={{ base: "none", lg: "block" }}>
        <HStack as="nav" aria-label="Collections" justify="center" spacing={9} h="44px" fontSize="sm">
          {[{ id: 0, attributes: { title: "All" } }, ...(categories?.data ?? [])].map((c) => {
            const active = c.id === activeCat;
            return (
              <Box
                key={c.id}
                as={Link}
                to={c.id ? `/products?category=${c.id}` : "/products"}
                color={active ? "fg" : "muted"}
                fontWeight={active ? 600 : 400}
                h="full"
                display="flex"
                alignItems="center"
                borderBottom="2px solid"
                borderColor={active ? "fg" : "transparent"}
                mb="-1px"
                _hover={{ color: "fg" }}
              >
                {c.attributes.title}
              </Box>
            );
          })}
        </HStack>
      </Box>

      <SearchDialog isOpen={search.isOpen} onClose={search.onClose} />

      <Drawer isOpen={menu.isOpen} onClose={menu.onClose} placement="left" size="xs">
        <DrawerOverlay />
        <DrawerContent borderRight="1px solid" borderColor="line">
          <DrawerCloseButton top={4} borderRadius={0} />
          <DrawerBody px={6} py={6}>
            <Logo />
            <Text {...caps} color="muted" mt={12} mb={3}>
              Collections
            </Text>
            <Stack spacing={0} fontSize="xl" fontFamily="heading" fontWeight={500}>
              <Box as={Link} to="/products" py={2}>
                Shop all
              </Box>
              {categories?.data.map((c) => (
                <Box key={c.id} as={Link} to={`/products?category=${c.id}`} py={2}>
                  {c.attributes.title}
                </Box>
              ))}
            </Stack>
            <Stack spacing={3} mt={10} {...caps}>
              <Box as={Link} to="/about">
                About
              </Box>
              <Box as={Link} to="/cart">
                Bag ({count})
              </Box>
            </Stack>
            {!isLoggedIn && (
              <Stack mt={10} spacing={3}>
                <Button as={Link} to="/login">
                  Sign in
                </Button>
                <Button as={Link} to="/register" variant="outline">
                  Create account
                </Button>
              </Stack>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Navbar;
