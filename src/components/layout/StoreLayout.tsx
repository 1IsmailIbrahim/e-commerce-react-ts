import { Box, Flex } from "@chakra-ui/react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import DemoBar from "./DemoBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

const StoreLayout = () => (
  <Flex direction="column" minH="100vh">
    <DemoBar />
    <Navbar />
    <Box as="main" flex={1}>
      <Outlet />
    </Box>
    <Footer />
    <CartDrawer />
    <ScrollRestoration />
  </Flex>
);

export default StoreLayout;
