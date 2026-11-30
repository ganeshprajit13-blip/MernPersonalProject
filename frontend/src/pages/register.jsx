import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PREDEFINED_PIN = "1234"; // Change this to your desired 4-digit password

export default function Password() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const numericValue = e.target.value.replace(/\D/g, "").slice(0, 4);
    setPin(numericValue);
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === PREDEFINED_PIN) {
      sessionStorage.setItem("site_unlocked", "true");
      navigate("/home");
    } else {
      setError("Incorrect 4-digit password. Try again.");
      setPin("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm text-center"
      >
        <h2 className="text-2xl font-bold mb-2">Enter Password</h2>
        <p className="text-gray-500 text-sm mb-6">
          Enter the 4-digit PIN to access the website
        </p>

        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={handleChange}
          placeholder="••••"
          className="w-full text-center text-2xl tracking-widest border border-gray-300 rounded-md py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={pin.length !== 4}
          className="w-full bg-blue-600 text-white py-2.5 rounded-md font-medium hover:bg-blue-700 disabled:bg-gray-400 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}