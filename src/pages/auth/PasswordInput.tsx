import { IconButton, Input, InputGroup, InputProps, InputRightElement } from "@chakra-ui/react";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const PasswordInput = (props: InputProps) => {
  const [show, setShow] = useState(false);
  return (
    <InputGroup>
      <Input type={show ? "text" : "password"} pr={12} {...props} />
      <InputRightElement h="full" w="44px">
        <IconButton variant="ghost" size="sm" aria-label={show ? "Hide password" : "Show password"} icon={show ? <FiEyeOff /> : <FiEye />} onClick={() => setShow((s) => !s)} color="muted" />
      </InputRightElement>
    </InputGroup>
  );
};

export default PasswordInput;
