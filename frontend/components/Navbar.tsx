"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";

export default function Navbar() {

  const router = useRouter();

  const [loggedIn, setLoggedIn] = useState(false);

useEffect(() => {

  const token = localStorage.getItem("access");

  setLoggedIn(!!token);

}, []);

  function handleLogout() {

    localStorage.removeItem("access");

    localStorage.removeItem("refresh");

    window.location.href = "/";

    alert("Logged out");

    router.push("/login");

    window.location.reload();
  }

  return (

    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">

      <Link href="/">
        <h1 className="font-bold text-2xl">
          Course Portal
        </h1>
      </Link>

      <div className="flex gap-5 items-center">

        {!loggedIn ? (

          <>

            <Link href="/login">
              Login
            </Link>

            <Link href="/signup">
              Signup
            </Link>

          </>

        ) : (

          <>

            <Link href="/my-registrations">
              My Registrations
            </Link>

            <Link href="/admin">
              Admin
            </Link>

            <Link href="/create-course">
    Create Course
  </Link>

            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </>

        )}

      </div>

    </nav>
  );
}