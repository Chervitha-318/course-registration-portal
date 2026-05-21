"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {

  const [registrations, setRegistrations] =
    useState<any[]>([]);

  const [message, setMessage] =
    useState<string | null>(null);

  const [messageType, setMessageType] =
    useState<"success" | "error" | null>(
      null
    );

  function showMessage(
    text: string,
    type: "success" | "error"
  ) {

    setMessage(text);

    setMessageType(type);

    setTimeout(() => {

      setMessage(null);

      setMessageType(null);

    }, 3000);
  }

  useEffect(() => {

    fetchRegistrations();

  }, []);

  async function fetchRegistrations() {

    const token =
      localStorage.getItem("access");

    const response = await fetch(
      "http://127.0.0.1:8000/registrations/all/",
      {
        headers: {
          "Authorization":
            `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (Array.isArray(data)) {

      setRegistrations(data);

    } else {

      showMessage(
        "Admins only",
        "error"
      );

      setRegistrations([]);
    }
  }

  async function updateStatus(
    registrationId: number,
    status: string
  ) {

    const token =
      localStorage.getItem("access");

    const response = await fetch(
      `http://127.0.0.1:8000/registrations/${registrationId}/`,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",

          "Authorization":
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          status,
        }),
      }
    );

    if (response.ok) {

      showMessage(
        `Registration ${status}`,
        "success"
      );

      fetchRegistrations();

    } else {

      const data =
        await response.json();

      showMessage(
        data.error ||
        "Action failed",
        "error"
      );
    }
  }

  const groupedRegistrations =
    registrations.reduce(
      (
        groups: any,
        registration: any
      ) => {

        const course =
          registration.course_title;

        if (!groups[course]) {

          groups[course] = [];
        }

        groups[course].push(
          registration
        );

        return groups;

      },
      {}
    );

  return (

    <main className="min-h-screen bg-gray-100 p-10">

      {message && (

        <div
          className={`fixed top-5 right-5 z-[9999] px-5 py-3 rounded-2xl text-white shadow-lg ${
            messageType === "success"
              ? "bg-green-600"
              : "bg-red-600"
          }`}
        >
          {message}
        </div>

      )}

      <h1 className="text-5xl font-bold mb-12">

        Instructor Dashboard

      </h1>

      {Object.entries(
        groupedRegistrations
      ).map(
        ([course, courseRegistrations]: any) => (

        <div
          key={course}
          className="mb-12"
        >

          <h2 className="text-3xl font-bold mb-6 text-black">

            {course}

          </h2>

          <div className="grid gap-6">

            {courseRegistrations.map(
              (registration: any) => (

              <div
                key={registration.id}
                className="bg-white p-6 rounded-2xl shadow-md border"
              >

                <h3 className="text-2xl font-bold mb-4">

                  Registration #
                  {registration.registration_number}

                </h3>

                <div className="space-y-2 mb-5">

                  <p>

                    <span className="font-semibold">
                      Student:
                    </span>{" "}

                    {registration.user_name}

                  </p>

                  <p>

                    <span className="font-semibold">
                      Status:
                    </span>{" "}

                    <span className="capitalize">

                      {registration.status}

                    </span>

                  </p>

                </div>

                <div className="flex gap-4">

                  <button
                    onClick={() =>
                      updateStatus(
                        registration.id,
                        "accepted"
                      )
                    }
                    className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        registration.id,
                        "rejected"
                      )
                    }
                    className="bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700 transition"
                  >
                    Reject
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      ))}

    </main>
  );
}