"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "@/lib/firebaseConfig";

import AdminSidebar from "@/components/features/admin/dashboard/AdminSidebar";
import SummaryCards from "@/components/features/admin/dashboard/SummaryCards";
import RecentMembers from "@/components/features/admin/dashboard/RecentMembers";
import RecentActivity from "@/components/features/admin/dashboard/RecentActivity";

function AdminDashboard() {

    const router = useRouter();

    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubcribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                router.replace("/login");
                setIsLoading(false);
                return;
            }

            setUser(currentUser);
            try {
                const userRef = doc(db, "users", currentUser.uid);
                const userSnap = await getDoc(userRef);

                if (!userSnap.exists()) {
                    setRole(null);
                    return;
                }

                const userData = userSnap.data();
                setRole(userData.role);

                if (userData.role === "member") {
                    router.replace("/member/dashboard");
                }
            } catch (error) {
                console.error("Role checking error:", error);
            } finally {
                setIsLoading(false);
            }
        });

        return () => unsubcribe();
    }, [router]);

    if (isLoading) {
        return <p className="p-8">Loading...</p>;
    }

    if (!user || role !== "admin") {
        return <p className="p-8">Access denied.</p>;
    }

    async function handleLogout() {
        try {
            await signOut(auth);
            router.replace("/login");
        } catch (error) {
            console.log("Logout error:", error.message);
        }
    }

  return (
    <main className="min-h-screen bg-gray-100 flex">

        <AdminSidebar/>

        <div className="flex-1 p-8">
            {/* Dashboard Header */}
            <div>
                <h1 className="text-3xl font-bold">
                    Admin Dashboard
                    </h1>

            <p className="mt-2 text-gray-600">
                Welcome to GYMONE Admin Panel!
            </p>

            <p className="mt-4">
                Admin: {user.displayName || user.email}
            </p>

            <button
              onClick={handleLogout}
              className="mt-6 rounded-lg bg-red-600 px-5 py-2 text-white"
            >
                Logout
            </button>
            </div> 

            {/* Dashboard Summary */}
            <SummaryCards />

            {/* Dashboard Details */}
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
                <RecentMembers/>
                <RecentActivity/>
            </div>

        </div>
    </main>
  );
}

export default AdminDashboard;
