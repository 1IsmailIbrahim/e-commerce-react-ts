import { Box, Button, CloseButton, Flex, Text } from "@chakra-ui/react";
import { useState } from "react";
import { isDemo } from "@/app/baseQuery";
import { api } from "@/app/api";
import { clearCart } from "@/app/cartSlice";
import { useAppDispatch } from "@/app/store";
import { resetDemoData } from "@/mock/strapi";
import { clearSession } from "@/lib/session";

const HIDE_KEY = "tenue-demo-note";

// small corner note instead of a banner, so the header stays clean
const DemoNote = () => {
  const dispatch = useAppDispatch();
  const [hidden, setHidden] = useState(() => sessionStorage.getItem(HIDE_KEY) === "1");
  if (!isDemo || hidden) return null;

  const reset = () => {
    resetDemoData();
    clearSession();
    dispatch(clearCart());
    dispatch(api.util.resetApiState());
  };

  const hide = () => {
    sessionStorage.setItem(HIDE_KEY, "1");
    setHidden(true);
  };

  return (
    <Box position="fixed" left={{ base: 3, sm: "auto" }} right={{ base: 3, md: 5 }} bottom={{ base: 3, md: 5 }} zIndex={30} maxW={{ base: "calc(100% - 24px)", sm: "300px" }} bg="canvas" border="1px solid" borderColor="line" boxShadow="0 8px 30px rgba(0,0,0,.08)" px={4} py={3}>
      <Flex align="flex-start" gap={3}>
        <Box flex={1}>
          <Text fontSize="2xs" fontWeight={600} letterSpacing="0.14em" textTransform="uppercase">
            Demo store
          </Text>
          <Text fontSize="xs" color="muted" mt={1}>
            Accounts, orders and admin edits stay in this browser.{" "}
            <Button variant="unstyled" h="auto" minW={0} fontSize="xs" fontWeight={600} color="fg" textDecoration="underline" textUnderlineOffset="3px" onClick={reset} verticalAlign="baseline">
              Reset data
            </Button>
          </Text>
        </Box>
        <CloseButton size="sm" mt={-1} mr={-2} borderRadius={0} onClick={hide} aria-label="Hide demo note" />
      </Flex>
    </Box>
  );
};

export default DemoNote;
