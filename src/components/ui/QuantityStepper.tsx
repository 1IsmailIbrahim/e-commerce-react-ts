import { Flex, IconButton, Text } from "@chakra-ui/react";
import { FiMinus, FiPlus } from "react-icons/fi";

interface Props {
  value: number;
  max?: number;
  onChange: (n: number) => void;
  size?: "sm" | "md";
  min?: number;
}

const QuantityStepper = ({ value, max, onChange, size = "md", min = 0 }: Props) => {
  const h = size === "sm" ? "32px" : "44px";
  return (
    <Flex align="center" border="1px solid" borderColor="line" h={h} w="fit-content">
      <IconButton
        variant="ghost"
        h="full"
        minW={h}
        aria-label="Decrease quantity"
        icon={<FiMinus size={14} />}
        onClick={() => onChange(value - 1)}
        isDisabled={value <= min}
      />
      <Text w={8} textAlign="center" fontSize="sm" fontWeight={600} sx={{ fontVariantNumeric: "tabular-nums" }}>
        {value}
      </Text>
      <IconButton
        variant="ghost"
        h="full"
        minW={h}
        aria-label="Increase quantity"
        icon={<FiPlus size={14} />}
        onClick={() => onChange(value + 1)}
        isDisabled={max !== undefined && value >= max}
      />
    </Flex>
  );
};

export default QuantityStepper;
