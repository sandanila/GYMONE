"use client";

import { useState } from "react";

import NameInput from "./NameInput";
import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import RegisterButton from "./RegisterButton";

import { registerUser } from "./registerService";

function RegisterForm() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill all fields.");
      return;
    }

    try {
      setIsLoading(true);

      const user = await registerUser(
        name.trim(),
        email.trim(),
        password
      );
      
      console.log("User ID:", user.uid);
      console.log("Display Name:", user.displayName);
      
      setSuccess("Account created successfully!");

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Registration Error:", error.code);

      setError(error.message);

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <NameInput
        value={name}
        onChange={setName}
      />

      <EmailInput
        value={email}
        onChange={setEmail}
      />

      <PasswordInput
        value={password}
        onChange={setPassword}
      />

      {error && (
        <p className="text-sm text-green-600">
          {error}
        </p>
      )}

      {success && (
        <p className="text-sm text-green-600">
          {success}
        </p>
      )}

      <RegisterButton
        isLoading={isLoading}
      />
    </form>
  );
}

export default RegisterForm;
