import { IconButton, useColorMode } from "@chakra-ui/react";
import { FiMoon, FiSun } from "react-icons/fi";

const ColorModeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const dark = colorMode === "dark";
  return (
    <IconButton
      variant="ghost"
      size="sm"
      onClick={toggleColorMode}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      icon={dark ? <FiSun size={17} /> : <FiMoon size={17} />}
    />
  );
};

export default ColorModeToggle;
