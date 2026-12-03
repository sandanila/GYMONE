"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebaseConfig";

function MemberDashboard() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [role, setRole] = useState(null);

    const router = useRouter();

    useEffect(() => {
        const unsubcribe = onAuthStateChanged(auth, async (currentUser) => {
            
            if (currentUser) {
                setUser(currentUser);

                const userRef = doc(db, "users", currentUser.uid);
                const userSnap = await getDoc(userRef);

                if (userSnap.exists()) {
                    const userData = userSnap.data();
                    setRole(userData.role);
                }
            } else {
                setUser(null);
                router.replace("/login");
            }

            setIsLoading(false);

            if (!currentUser) {
                router.replace("/login");
            }
        });

        return () => unsubcribe();
    }, [router]);

    async function handleLogout() {
        try {
            await signOut(auth);

            console.log("Logout successful!");

            router.push("/login");

        } catch (error) {
            console.log("Logout Error:", error.message);
        }
    }

    if (isLoading) {
        return <p className="p-8">Loading...</p>;
    }

    if (!user) {
        return null;
    }

    if (role !== "member") {
        return <p className="p-8">Access denied.</p>;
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
