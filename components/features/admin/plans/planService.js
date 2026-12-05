import {
    collection,
    getDocs,
    serverTimestamp,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    deleteDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebaseConfig";

// Get active membership plans
export async function getMembershipPlans() {
    const plansRef = collection(db, "membershipPlans");

    const snapshot = await getDocs(plansRef);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

// Add a new membership plan
export async function addMembershipPlan(planData) {
    const planId = planData.name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

    const planRef = doc(db, "membershipPlans", planId);

    // Check whether the plan already exists
    const existingPlan = await getDoc(planRef);

    if (existingPlan.exists()) {
        throw new Error("A membership plan with this name already exists.");
    }

    await setDoc(planRef, {
        ...planData,
        createdAt: serverTimestamp(),
    });
}

// Update an existing membership plan
export async function updateMembershipPlan(planId, updateData) {
    const planRef = doc(db, "membershipPlans", planId);

    await updateDoc(planRef, {
        ...updateData,
        updatedAt: serverTimestamp(),
    });
}

// Activate or deactivate a membership plan
export async function toggleMembershipPlanStatus(planId, currentStatus) {
    const planRef = doc(db, "membershipPlans", planId);

    await updateDoc(planRef, {
        isActive: !currentStatus,
        updatedAt: serverTimestamp(),
    });

    console.log("Membership plan status updated successfully");
}

// Delete a membership plan
export async function deleteMembershipPlan(planId) {
    const planRef = doc(db, "membershipPlans", planId);

    await deleteDoc(planRef);

    console.log("Membership plan deleted successfully");
}