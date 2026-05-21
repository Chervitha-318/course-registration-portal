"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MyRegistrationsPage() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<any[]>([]);

   const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] =
    useState<"success" | "error" | null>(null);

 function showMessage(text: string, type: "success" | "error") {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage(null);
      setMessageType(null);
    }, 3000);
  }
   
useEffect(() => {

  const token = localStorage.getItem("access");

  if (!token) {

    router.push("/login");

    return;
  }

  fetchRegistrations();

}, []);

  async function fetchRegistrations() {

    const token = localStorage.getItem("access");

    const response = await fetch(
      "http://127.0.0.1:8000/registrations/my-registrations/",
      {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      }
    );

const data = await response.json();

if (Array.isArray(data)) {

  setRegistrations(data);

} else {

  showMessage("Please login again","error");

  setRegistrations([]);
}
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">

 {message && (
        <div
         className={`mb-6 p-4 rounded-2xl font-semibold shadow-md ${
  messageType === "success"
    ? "bg-green-100 text-green-700 border border-green-300"
    : "bg-red-100 text-red-700 border border-red-300"
}`} 
        >
          {message}
        </div>
      )}


      <h1 className="text-4xl font-bold mb-10">
        My Registrations
      </h1>
      {registrations.length === 0 && (

  <div className="bg-white p-10 rounded-2xl shadow-md text-center">

    <h2 className="text-2xl font-bold mb-2">
      No Registrations Yet
    </h2>

    <p className="text-gray-600">
      Register for a course to see it here.
    </p>

  </div>

)}
      <div className="grid gap-6">

        {registrations.map((registration: any) => (

          <div
            key={registration.id}
            className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl transition"
          >

            <h2 className="text-2xl font-bold mb-2">
              {registration.course_title}
            </h2>

            <p>
              <span className="font-semibold">
                Status:
              </span>{" "}

              <span
  className={`capitalize px-3 py-1 rounded-full text-sm font-semibold ${
    registration.status === "accepted"
      ? "bg-green-100 text-green-700"

      : registration.status === "rejected"
      ? "bg-red-100 text-red-700"

      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {registration.status}
</span>
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}