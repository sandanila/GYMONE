"use client";

import { useEffect, useState } from "react";

import {
    Users,
    UserCheck,
    Wallet,
    ClipboardCheck,
} from "lucide-react";

import { getTotalMembers } from "./adminDashboardService";

const summaryItems = [
    {
        title: "Total Members",
        description: "Registered members",
        icon: Users,
    },
    {
        title: "Active Members",
        value: "180",
        description: "Currently active",
        icon: UserCheck,
    },
    {
        title: "Total Payments",
        value: "Rs. 45",
        description: "Total collected",
        icon: Wallet,
    },
    {
        title: "Today's Attendance",
        value: "45",
        description: "Today's check-ins",
        icon: ClipboardCheck,
    },
];

function SummaryCards() {

    const [totalMembers, setTotalMembers] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTotalMembers() {
            try {
                const count = await getTotalMembers();
                setTotalMembers(count);
            } catch (error) {
                console.error("Failed to load total members:", error);
                setError("Unable to load members");
            } finally {
                setIsLoading(false);
            }
        }

        loadTotalMembers();
    }, []);

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryItems.map((item) => {
            const Icon = item.icon;

            const value =
              item.title === "Total Members"
                ? isLoading
                  ? "Loading..."
                  : error
                    ? "Error"
                    : totalMembers
                : item.value;

            return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-5 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">{item.title}</p>
                        <Icon size={22} className="text-gray-500" />
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-gray-800">
                        {value}
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                        {item.description}
                    </p>
                </div>
            );
        })}      
    </div>
  );
}

export default SummaryCards;
