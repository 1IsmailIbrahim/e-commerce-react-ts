import { Box, Flex, Menu, MenuButton, MenuDivider, MenuItem, MenuList, Text } from "@chakra-ui/react";
import { FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { clearSession, useSession } from "@/lib/session";

const AccountMenu = ({ variant = "icon" }: { variant?: "icon" | "text" }) => {
  const { user, isAdmin } = useSession();
  const navigate = useNavigate();
  if (!user) return null;

  const signOut = () => {
    clearSession();
    navigate("/");
  };

  return (
    <Menu placement="bottom-end">
      <MenuButton aria-label="Account" _focusVisible={{ boxShadow: "0 0 0 2px var(--chakra-colors-fg)" }}>
        {variant === "text" ? (
          <Text fontSize="xs" fontWeight={600} letterSpacing="0.14em" textTransform="uppercase" py={1} borderBottom="1px solid transparent" _hover={{ borderColor: "fg" }}>
            Account
          </Text>
        ) : (
          <Flex boxSize={8} align="center" justify="center">
            <FiUser size={18} />
          </Flex>
        )}
      </MenuButton>
      <MenuList>
        <Box px={3} py={2}>
          <Text fontSize="sm" fontWeight={600}>
            {user.username}
          </Text>
          <Text fontSize="xs" color="muted">
            {user.email}
          </Text>
        </Box>
        <MenuDivider borderColor="line" />
        {isAdmin && (
          <MenuItem as={Link} to="/dashboard">
            Dashboard
          </MenuItem>
        )}
        <MenuItem as={Link} to="/cart">
          Bag
        </MenuItem>
        <MenuItem onClick={signOut}>Sign out</MenuItem>
      </MenuList>
    </Menu>
  );
};

export default AccountMenu;
