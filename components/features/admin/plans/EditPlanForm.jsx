"use client";

import { useState } from "react";
import { updateMembershipPlan } from "@/components/features/admin/plans/planService";

function EditPlanForm({ plan, onPlanUpdated, onCancel }) {
  const [name, setName] = useState(plan.name);
  const [durationDays, setDurationDays] = useState(plan.durationDays);
  const [price, setPrice] = useState(plan.price);
  const [isActive, setIsActive] = useState(plan.isActive);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
        setError("Please enter a plan name.");
        return;
    }

    if (Number(durationDays) <= 0 || !durationDays) {
        setError("Please enter a valid duration.");
        return;
    }

    if (Number(price) <= 0 || !price) {
        setError("Please enter a valid price.");
        return;
    }

    try {
        setIsSubmitting(true);
        setError("");

        const updatedData = {
            name: name.trim(),
            durationDays: Number(durationDays),
            price: Number(price),
            isActive: isActive,
        };

        await updateMembershipPlan(plan.id, updatedData);

        if (onPlanUpdated) {
            await onPlanUpdated();
        }

        onCancel();

    } catch (error) {
        console.error("Error updating membership plan:", error);
        setError("Failed to update membership plan.");
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-xl font-bold text-gray-800">
        Edit Membership Plan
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
              min="1"
              required
              value={durationDays}
              onChange={(e) => setDurationDays(e.target.value)}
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
              min="1"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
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

        {error && (
            <p className="text-sm text-red-600">
                {error}
            </p>
        )}

        {/* Buttons */}
        <div className="flex gap-3">

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
                {isSubmitting ? "Updating..." : "Update Plan"}
            </button>

            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="rounded-lg bg-gray-200 pa-4 py-3 font-semibold text-gray-700 hover:bg-gray-300"
            >
                Cancel
            </button>

        </div>

      </form>
    </div>
  );
}

export default EditPlanForm;
