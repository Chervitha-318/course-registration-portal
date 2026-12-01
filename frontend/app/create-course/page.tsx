"use client";

import { useEffect, useState } from "react";

export default function CreateCoursePage() {
  const [loading, setLoading] = useState(true);

  const [isAdmin, setIsAdmin] = useState(false);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [schedule, setSchedule] = useState("");

  const [capacity, setCapacity] = useState("");

const [successMessage, setSuccessMessage] =
  useState("");

const [errorMessage, setErrorMessage] =
  useState(""); 
useEffect(() => {

  const token = localStorage.getItem("access");

  if (!token) {

    setLoading(false);

    return;
  }

  try {

    const payload = JSON.parse(
      atob(token.split('.')[1])
    );

    if (payload.is_admin) {

      setIsAdmin(true);
    }

  } catch (error) {

    console.log(error);
  }

  setLoading(false);

}, []);
  async function handleCreateCourse(e: React.FormEvent<HTMLFormElement>) {

    e.preventDefault();

    const token = localStorage.getItem("access");

    const response = await fetch(
      "http://127.0.0.1:8000/courses/create/",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          "Authorization": `Bearer ${token}`,
        },

        body: JSON.stringify({
          title,
          description,
          schedule,
          capacity,
        }),
      }
    );

    if (response.ok) {

      setSuccessMessage("Course created successfully!");
      setErrorMessage("");

      setTitle("");
      setDescription("");
      setSchedule("");
      setCapacity("");

    } else {

      const data = await response.json();

console.log(data);

setErrorMessage(JSON.stringify(data));

setSuccessMessage("");
    }
  }
if (loading) {

  return <p>Loading...</p>;
}

if (!isAdmin) {

  return (

    <div className="p-10 text-center">

      <h1 className="text-3xl font-bold text-red-600">
        Admins Only
      </h1>

    </div>
  );
}
  return (

    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-xl">

        <h1 className="text-4xl font-bold mb-6 text-center">
          Create Course
        </h1>

{successMessage && (

  <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-4">

    {successMessage}

  </div>

)}

{errorMessage && (

  <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-4">

    {errorMessage}

  </div>

)}
        <form
          onSubmit={handleCreateCourse}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full p-3 border rounded-lg"
          />



          <input
            type="text"
            placeholder="Schedule"
            value={schedule}
            onChange={(e) =>
              setSchedule(e.target.value)
            }
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) =>
              setCapacity(e.target.value)
            }
            className="w-full p-3 border rounded-lg"
          />

          <button
            className="w-full bg-black text-white py-3 rounded-xl"
          >
            Create Course
          </button>

        </form>

      </div>

    </main>
  );
}