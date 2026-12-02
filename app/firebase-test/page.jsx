
"use client";

import { auth } from "@/lib/firebaseConfig";

export default function FirebaseTest() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold">
          Firebase Connection Test
        </h1>

        <p className="mt-4 text-green-600">
          Firebase Auth Initialized!
        </p>

        <p className="mt-2">
          App Name: {auth.app.name}
        </p>
      </div>
    </div>
  );
}
