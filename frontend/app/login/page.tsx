"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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


  async function handleLogin(e: any) {

    e.preventDefault();

    const response = await fetch(
      "http://127.0.0.1:8000/auth/login/",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {

      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      showMessage("Login successful!","success");
      setTimeout(() => {
     window.location.href = "/"; 
      },1500);
    } else {

      showMessage("Invalid credentials","error");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>
        {message && (
  <div
    className={`mb-6 p-4 rounded-xl text-white font-semibold ${
      messageType === "success" ? "bg-green-600" : "bg-red-600"
    }`}
  >
    {message}
  </div>
)}
        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />

          <button
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Login
          </button>

        </form>

      </div>

    </main>
  );
}