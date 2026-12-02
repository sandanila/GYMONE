"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "@/lib/firebaseConfig";

function MemberDashboard() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubcribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setIsLoading(false);
        });

        return () => unsubcribe();
    }, []);

    async function handleLogout() {
        try {
            await signOut(auth);
            console.log("Logout successful!");
        } catch (error) {
            console.log("Logout Error:", error.message);
        }
    }

    if (isLoading) {
        return <p className="p-8">Loading...</p>;
    }

    if (!user) {
        return <p className="p-8">Please login first.</p>
    }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-5xl">
            <h1 className="text-3xl font-bold text-gray-900">
                Member Dashboard
            </h1>

            <button
              onClick={handleLogout}
              className="mt-6 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
                Logout
            </button>

            <div className="mt-6 rounded-xl bg-white p-6 shadow">
                <h2 className="text-xl font-semibold">
                    Welcome, {user.displayName || "Member"}!
                </h2>

                <p className="mt-2 text-gray-600">
                    Email: {user.email}
                </p>

                <p className="mt-2 text-gray-600">
                    User ID: {user.uid}
                </p>

            </div>
        </div>

    </main>
  );
}

export default MemberDashboard;
