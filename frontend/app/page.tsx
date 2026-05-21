"use client";

import { useEffect, useState } from "react";

export default function HomePage() {

  const [courses, setCourses] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [registering, setRegistering] =
    useState<number | null>(null);

  const [isAdmin, setIsAdmin] =
    useState(false);

  const [username, setUsername] =
    useState("");

  const [message, setMessage] =
    useState<string | null>(null);

  const [messageType, setMessageType] =
    useState<"success" | "error" | null>(
      null
    );

  const [editingCourse, setEditingCourse] =
    useState<any | null>(null);

  const [editTitle, setEditTitle] =
    useState("");

  const [editDescription,
    setEditDescription] =
    useState("");

  const [editInstructor,
    setEditInstructor] =
    useState("");

  const [editSchedule,
    setEditSchedule] =
    useState("");

  const [editCapacity,
    setEditCapacity] =
    useState("");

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

    fetchCourses();

    const token = localStorage.getItem(
      "access"
    );

    if (token) {

      try {

        const payload = JSON.parse(
          atob(token.split(".")[1])
        );

        if (payload.is_admin) {

          setIsAdmin(true);
        }

        setUsername(payload.username);

      } catch (error) {

        console.log(error);
      }
    }

  }, []);

  async function fetchCourses() {

    const response = await fetch(
      "http://127.0.0.1:8000/courses/"
    );

    const data = await response.json();

    setCourses(data);

    setLoading(false);
  }

  async function handleRegister(
    courseId: number
  ) {

    const token = localStorage.getItem(
      "access"
    );

    if (!token) {

      showMessage(
        "Please login first",
        "error"
      );

      return;
    }

    setRegistering(courseId);

    const response = await fetch(
      "http://127.0.0.1:8000/registrations/",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          "Authorization":
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          course: courseId,
        }),
      }
    );

    const data = await response.json();

    setRegistering(null);

    if (response.ok) {

      showMessage(
        "Successfully registered!",
        "success"
      );

    } else {

      showMessage(
        data.error ||
        "Registration failed",
        "error"
      );
    }
  }

  async function handleDelete(
    courseId: number
  ) {

    const token = localStorage.getItem(
      "access"
    );

    const response = await fetch(
      `http://127.0.0.1:8000/courses/delete/${courseId}/`,
      {
        method: "DELETE",

        headers: {
          "Authorization":
            `Bearer ${token}`,
        },
      }
    );

    if (response.ok) {

      showMessage(
        "Course deleted",
        "success"
      );

      fetchCourses();

} else {

  const data = await response.json();

  showMessage(
    data.error || "Delete failed",
    "error"
  );
}
  }

  async function handleEditCourse() {

    const token = localStorage.getItem(
      "access"
    );

    const response = await fetch(
      `http://127.0.0.1:8000/courses/edit/${editingCourse.id}/`,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",

          "Authorization":
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          title: editTitle,
          description:
            editDescription,
          instructor:
            editInstructor,
          schedule:
            editSchedule,
          capacity:
            Number(editCapacity),
        }),
      }
    );

    if (response.ok) {

      showMessage(
        "Course updated",
        "success"
      );

      setEditingCourse(null);

      fetchCourses();

} else {

  const data = await response.json();

  showMessage(
    data.error || "Update failed",
    "error"
  );
}
  }

  return (

    <main className="min-h-screen bg-gray-100">

      <section className="bg-black text-white py-20 text-center">

        <h1 className="text-6xl font-bold mb-6">
          Course Registration Portal
        </h1>

        <p className="text-xl text-gray-300">
          Register for courses seamlessly
        </p>

      </section>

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

      {editingCourse && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-2xl w-[400px] space-y-4">

            <h2 className="text-2xl font-bold">
              Edit Course
            </h2>

            <div>

              <label className="font-semibold">
                Title
              </label>

              <input
                value={editTitle}
                onChange={(e) =>
                  setEditTitle(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded mt-1"
              />

            </div>

            <div>

              <label className="font-semibold">
                Description
              </label>

              <textarea
                value={editDescription}
                onChange={(e) =>
                  setEditDescription(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded mt-1"
              />

            </div>

            <div>

              <label className="font-semibold">
                Instructor
              </label>

              <input
                value={editInstructor}
                onChange={(e) =>
                  setEditInstructor(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded mt-1"
              />

            </div>

            <div>

              <label className="font-semibold">
                Schedule
              </label>

              <input
                value={editSchedule}
                onChange={(e) =>
                  setEditSchedule(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded mt-1"
              />

            </div>

            <div>

              <label className="font-semibold">
                Capacity
              </label>

              <input
                type="number"
                value={editCapacity}
                onChange={(e) =>
                  setEditCapacity(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded mt-1"
              />

            </div>

            <div className="flex gap-4">

              <button
                onClick={handleEditCourse}
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl"
              >
                Save
              </button>

              <button
                onClick={() =>
                  setEditingCourse(null)
                }
                className="flex-1 bg-gray-300 py-3 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

      <section className="p-10">

        {loading && (

          <p className="text-lg text-gray-500 mb-6">
            Loading courses...
          </p>

        )}

        <h2 className="text-3xl font-bold mb-8">
          Available Courses
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {courses.length === 0 ? (

            <p className="text-gray-500">
              No courses available.
            </p>

          ) : (

            courses.map((course: any) => (

              <div
                key={course.id}
                className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl transition"
              >

                <h2 className="text-2xl font-bold mb-3">
                  {course.title}
                </h2>

                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>

                <div className="space-y-2">

                  <p>
                    <span className="font-semibold">
                      Instructor:
                    </span>{" "}
                    {course.instructor}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Schedule:
                    </span>{" "}
                    {course.schedule}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Capacity:
                    </span>{" "}
                    {course.capacity}
                  </p>

                </div>

                <button
                  onClick={() =>
                    handleRegister(course.id)
                  }
                  className="mt-6 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
                >
                  {registering === course.id
                    ? "Registering..."
                    : "Register"}
                </button>

                {isAdmin &&
                  course.created_by_username === username && (

                  <button
                    onClick={() => {

                      setEditingCourse(course);

                      setEditTitle(
                        course.title
                      );

                      setEditDescription(
                        course.description
                      );

                      setEditInstructor(
                        course.instructor
                      );

                      setEditSchedule(
                        course.schedule
                      );

                      setEditCapacity(
                        course.capacity
                      );
                    }}
                    className="mt-3 w-full bg-blue-600 text-white py-3 rounded-xl"
                  >
                    Edit Course
                  </button>

                )}

                {isAdmin &&
                  course.created_by_username === username && (

                  <button
                    onClick={() =>
                      handleDelete(course.id)
                    }
                    className="mt-3 w-full bg-red-600 text-white py-3 rounded-xl"
                  >
                    Delete Course
                  </button>

                )}

              </div>

            ))

          )}

        </div>

      </section>

    </main>
  );
}