"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import LoginButton from "./LoginButton";

import { loginUser } from "./loginService";

function LoginForm() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");

        if (!email.trim() || !password) {
            setError("Please fill all fields.");
            return;
        }

        try {
            setIsLoading(true);

            console.log("Login button clicked - starting Firebase login");

            const result = await loginUser(
                email.trim(),
                password
            );

            console.log("Login User:", result.user);
            console.log("User Role:", result.role);
            
            // Redirect according to user role
            if (result.role === "admin") {
                router.push("/admin/dashboard");
            } else if (result.role === "member") {
                router.push("/member/dashboard");
            } else {
                setError("Invalid user role.");
            }

        } catch (error) {
            console.log("Error Code:", error.code);
            console.log("Error message:", error.message);
            console.log("Full Error:", error);

            setError(error.message);
            
        } finally {
            setIsLoading(false);
        }
        
    }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

        <EmailInput
          value={email}
          onChange={setEmail}
        />

        <PasswordInput
          value={password}
          onChange={setPassword}
        />

        {error && (
            <p className="text-sm text-red-600">
                {error}
            </p>
        )}

        <LoginButton isLoading={isLoading} />
    </form>
  );
}

export default LoginForm;
