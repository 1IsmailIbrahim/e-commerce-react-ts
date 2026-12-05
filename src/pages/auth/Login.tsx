import { Box, Button, Divider, Flex, FormControl, FormErrorMessage, FormLabel, Input, Stack, Text, useToast } from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLoginMutation } from "@/app/api";
import { isDemo } from "@/app/baseQuery";
import { DEMO_ACCOUNTS } from "@/mock/strapi";
import { setSession } from "@/lib/session";
import { getErrorMessage } from "@/lib/format";
import AuthLayout from "./AuthLayout";
import PasswordInput from "./PasswordInput";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginPage = () => {
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");

  const from = (location.state as { from?: string } | null)?.from;
  const emailBad = touched && !EMAIL.test(identifier);
  const passBad = touched && password.length < 6;

  const signIn = async (creds: { identifier: string; password: string }) => {
    setError("");
    try {
      const res = await login(creds).unwrap();
      setSession(res);
      toast({ title: `Welcome back, ${res.user.username.split(" ")[0]}`, status: "success", duration: 2500 });
      navigate(from ?? (res.user.admin ? "/dashboard" : "/"), { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't sign you in"));
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!EMAIL.test(identifier) || password.length < 6) return;
    signIn({ identifier, password });
  };

  return (
    <AuthLayout
      title="Sign in"
      subtitle={
        <>
          New here?{" "}
          <Text as={Link} to="/register" state={location.state} color="fg" fontWeight={600} textDecoration="underline" textUnderlineOffset="3px">
            Create an account
          </Text>
        </>
      }
    >
      <Stack as="form" onSubmit={submit} noValidate spacing={5}>
        <FormControl isInvalid={emailBad}>
          <FormLabel fontSize="sm">Email</FormLabel>
          <Input type="email" autoComplete="email" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
          <FormErrorMessage fontSize="xs">Enter a valid email address</FormErrorMessage>
        </FormControl>
        <FormControl isInvalid={passBad}>
          <FormLabel fontSize="sm">Password</FormLabel>
          <PasswordInput autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <FormErrorMessage fontSize="xs">At least 6 characters</FormErrorMessage>
        </FormControl>
        {error && (
          <Text fontSize="sm" color="sale">
            {error}
          </Text>
        )}
        <Button type="submit" size="lg" isLoading={isLoading} mt={2}>
          Sign in
        </Button>
      </Stack>

      {isDemo && (
        <Box mt={10}>
          <Flex align="center" gap={4} mb={5}>
            <Divider />
            <Text fontSize="xs" color="muted" whiteSpace="nowrap" letterSpacing="0.08em" textTransform="uppercase">
              Demo accounts
            </Text>
            <Divider />
          </Flex>
          <Stack direction={{ base: "column", sm: "row" }} spacing={3}>
            <Button flex={1} variant="outline" isDisabled={isLoading} onClick={() => signIn({ identifier: DEMO_ACCOUNTS.customer.email, password: DEMO_ACCOUNTS.customer.password })}>
              Continue as shopper
            </Button>
            <Button flex={1} variant="outline" isDisabled={isLoading} onClick={() => signIn({ identifier: DEMO_ACCOUNTS.admin.email, password: DEMO_ACCOUNTS.admin.password })}>
              Continue as admin
            </Button>
          </Stack>
        </Box>
      )}
    </AuthLayout>
  );
};

export default LoginPage;
