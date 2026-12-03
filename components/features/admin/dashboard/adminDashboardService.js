import { collection, getDocs, orderBy, query } from "firebase/firestore";

import { db } from "@/lib/firebaseConfig";

export async function getRecentMembers() {
    const membersRef = collection(db, "users");

    const membersQuery = query(
        membersRef,
        orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(membersQuery);

    return snapshot.docs
      .filter((document) => document.data().role === "member")
      .slice(0, 5)
      .map((document) => ({
        id: document.id,
        ...document.data(),
      }));
}