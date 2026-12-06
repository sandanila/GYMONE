import {
    collection,
    getDocs,
    query,
    where,
    addDoc,
    serverTimestamp,
    Timestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebaseConfig";

// Get active membership plans
export async function getActiveMembershipPlans() {
    const plansRef = collection(db, "membershipPlans");

    const activePlansQuery = query(
        plansRef,
        where("isActive", "==", true)
    );

    const snapshot = await getDocs(activePlansQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

// Get all members
export async function getAllMembers() {
    const membersRef = collection(db, "users");

    const membersQuery = query(
        membersRef,
        where("role", "==", "member")
    );

    const snapshot = await getDocs(membersQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

// Check whether a member already has an active membership
export async function hasActiveMembership(userId) {
    const membershipsRef = collection(db, "memberships");

    const activeMembershipQuery = query(
        membershipsRef,
        where("userId", "==", userId),
        where("status", "==", "active")
    );

    const snapshot = await getDocs(activeMembershipQuery);

    return !snapshot.empty;
}

// Assign membership to a member
export async function assignMembership(membershipData) {

    // Check existing active membership
    const alreadyHasMembership = await hasActiveMembership(
        membershipData.userId
    );
    // Stop if an active membership already exists
    if (alreadyHasMembership) {
        throw new Error(
            "This member already has an active membership."
        );
    }
    
    const membershipsRef = collection(db, "memberships");

    const startDate = new Date(membershipData.startDate);

    const endDate = new Date(startDate);

    endDate.setDate(
        endDate.getDate() + Number(membershipData.durationDays)
    );

    await addDoc(membershipsRef, {
        userId: membershipData.userId,
        planId: membershipData.planId,
        planName: membershipData.planName,
        price: Number(membershipData.price),

        startDate: Timestamp.fromDate(startDate),
        endDate: Timestamp.fromDate(endDate),

        status: "active",
        createdAt: serverTimestamp(),
    });
}