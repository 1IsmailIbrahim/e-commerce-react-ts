import { Button, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, Stack, Text, useToast } from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "@/app/api";
import { setSession } from "@/lib/session";
import { getErrorMessage } from "@/lib/format";
import AuthLayout from "./AuthLayout";
import PasswordInput from "./PasswordInput";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterPage = () => {
  const [register, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const [v, setV] = useState({ username: "", email: "", password: "", confirm: "" });
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");

  const bad = {
    username: touched && !v.username.trim(),
    email: touched && !EMAIL.test(v.email),
    password: touched && v.password.length < 6,
    confirm: touched && v.confirm !== v.password,
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!v.username.trim() || !EMAIL.test(v.email) || v.password.length < 6 || v.confirm !== v.password) return;
    setError("");
    try {
      const res = await register({ username: v.username.trim(), email: v.email.trim(), password: v.password }).unwrap();
      setSession(res);
      toast({ title: "Your account is ready", status: "success", duration: 2500 });
      navigate((location.state as { from?: string } | null)?.from ?? "/", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't create your account"));
    }
  };

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  return (
    <AuthLayout
      title="Create an account"
      subtitle={
        <>
          Already have one?{" "}
          <Text as={Link} to="/login" state={location.state} color="fg" fontWeight={600} textDecoration="underline" textUnderlineOffset="3px">
            Sign in
          </Text>
        </>
      }
    >
      <Stack as="form" onSubmit={submit} noValidate spacing={5}>
        <FormControl isInvalid={bad.username}>
          <FormLabel fontSize="sm">Name</FormLabel>
          <Input autoComplete="name" value={v.username} onChange={set("username")} />
          <FormErrorMessage fontSize="xs">Tell us what to call you</FormErrorMessage>
        </FormControl>
        <FormControl isInvalid={bad.email}>
          <FormLabel fontSize="sm">Email</FormLabel>
          <Input type="email" autoComplete="email" value={v.email} onChange={set("email")} />
          <FormErrorMessage fontSize="xs">Enter a valid email address</FormErrorMessage>
        </FormControl>
        <FormControl isInvalid={bad.password}>
          <FormLabel fontSize="sm">Password</FormLabel>
          <PasswordInput autoComplete="new-password" value={v.password} onChange={set("password")} />
          {bad.password ? <FormErrorMessage fontSize="xs">At least 6 characters</FormErrorMessage> : <FormHelperText fontSize="xs">At least 6 characters</FormHelperText>}
        </FormControl>
        <FormControl isInvalid={bad.confirm}>
          <FormLabel fontSize="sm">Confirm password</FormLabel>
          <PasswordInput autoComplete="new-password" value={v.confirm} onChange={set("confirm")} />
          <FormErrorMessage fontSize="xs">Passwords don't match</FormErrorMessage>
        </FormControl>
        {error && (
          <Text fontSize="sm" color="sale">
            {error}
          </Text>
        )}
        <Button type="submit" size="lg" isLoading={isLoading} mt={2}>
          Create account
        </Button>
      </Stack>
    </AuthLayout>
  );
};

export default RegisterPage;
