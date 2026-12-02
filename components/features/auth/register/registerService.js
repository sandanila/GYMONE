import {
    createUserWithEmailAndPassword,
    updateProfile,
} from "firebase/auth";

import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import { auth, db } from "@/lib/firebaseConfig";

export async function registerUser(name, email, password) {

    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name,
      });

      console.log("Saved Display Name:", user.displayName);

      const userRef = doc(db, "users", user.uid);

      await setDoc(userRef, {
        uid: user.uid,
        name: name,
        email: email,
        role: "member",
        createdAt: serverTimestamp(),
      });

      return user;
}