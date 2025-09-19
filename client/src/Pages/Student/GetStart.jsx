import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:3000/api"; // same as backend

export default function GetStart() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleContinue = async () => {
    if (!name.trim()) return;
    setLoading(true);

    try {
      // ✅ Create student user with entered name
      const res = await axios.post(`${API_BASE}/users`, {
        name,
        role: "student",
      });

      const newUser = res.data.data;
      localStorage.setItem("sessionId", newUser.sessionId);
      localStorage.setItem("role", newUser.role);

      // Redirect to question card
      navigate("/questioncard", { state: { name } });
    } catch (err) {
      console.error(err);
      alert("Failed to create student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 bg-white">
      {/* Badge */}
      <motion.span
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-3 py-1 text-sm font-medium text-white bg-gradient-to-r from-[#7565D9] to-[#4D0ACD] rounded-full shadow-sm"
      >
        Intervue Poll
      </motion.span>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-2xl font-bold mt-6"
      >
        Let’s <span className="text-black">Get Started</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-gray-500 mt-2 max-w-lg"
      >
        Enter your name to join the poll as a student.
      </motion.p>

      {/* Input Field */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 w-full max-w-sm"
        >
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </motion.div>
      )}

      {/* Continue Button */}
      {!loading ? (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          onClick={handleContinue}
          disabled={!name.trim()}
          className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-[#8F64E1] to-[#1D68BD] text-white font-medium cursor-pointer shadow-md hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="mt-8 flex flex-col items-center"
        >
          {/* Spinner */}
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          {/* Waiting Text */}
          <p className="mt-4 text-gray-600 font-medium">
            Creating your account...
          </p>
        </motion.div>
      )}
    </div>
  );
}
