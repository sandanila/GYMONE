"use client";

import { useState } from "react";
import { addMembershipPlan } from "@/components/features/admin/dashboard/adminDashboardService";

function AddPlanForm({ onPlanAdded }) {
    const [name, setName] = useState("");
    const [durationDays, setDurationDays] = useState("");
    const [price, setPrice] = useState("");
    const [isActive, setIsActive] = useState(true);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim()) {
            alert("Please enter a plan name.");
            return;
        }

        if (!durationDays || Number(durationDays) <= 0) {
            alert("Please enter a valid duration.");
            return;
        }

        if (!price || Number(price) <= 0) {
            alert("Please enter a valid price.");
            return;
        }

        try {
            const planData = {
                name: name.trim(),
                durationDays: Number(durationDays),
                price: Number(price),
                isActive: isActive,
            };

            await addMembershipPlan(planData);

            alert("Membership plan added successfully!");
            if (onPlanAdded) {
                onPlanAdded();
            }

            setName("");
            setDurationDays("");
            setPrice("");
            setIsActive(true);

        } catch (error) {
            console.error("Error adding membership plan:", error);
            alert("Failed to add membership plan.");
        }
    }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-gray-800">
            Add New Membership Plan
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Plan Name */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Plan Name
                </label>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter plan name"
                  className="w-full rounded-lg border border-gray-300 p-3"
                />
            </div>

            {/* Duration */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Duration (Days)
                </label>

                <input
                  type="number"
                  required
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  placeholder="Enter duration"
                  className="w-full rounded-lg border border-gray-300 p-3"
                />
            </div>

            {/* Price */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Price (Rs.)
                </label>

                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                  className="w-full rounded-lg border border-gray-300 p-3"
                />
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />

                <label className="text-sm text-gray-700">
                    Active Plan
                </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
            >
                Add Plan
            </button>
        </form>
      
    </div>
  );
}

export default AddPlanForm;
