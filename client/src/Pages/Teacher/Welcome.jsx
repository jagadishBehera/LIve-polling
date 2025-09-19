import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import io from "socket.io-client";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:3000/api"; // change if deployed
const socket = io("http://localhost:3000");   // same port as backend

export default function Wel() {
  const [selectedRole, setSelectedRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleContinue = async () => {
    try {
      setLoading(true);
  
      if (selectedRole === "teacher") {
        // ✅ Only create teacher immediately
        const res = await axios.post(`${API_BASE}/users`, {
          name: "Anonymous Teacher", // or input field later
          role: "teacher",
        });
  
        const newUser = res.data.data;
        localStorage.setItem("sessionId", newUser.sessionId);
        localStorage.setItem("role", newUser.role);
  
        navigate("/create-question");
      } else {
        // ✅ Student → go to GetStart, enter name first
        navigate("/getstart");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create user");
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
        Welcome to the <span className="text-black">Live Polling System</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-gray-500 mt-2 max-w-md"
      >
        Please select the role that best describes you to begin using the live
        polling system
      </motion.p>

      {/* Role Selection */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col md:flex-row gap-6 mt-8"
      >
        {/* Student Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          onClick={() => setSelectedRole("student")}
          className={`cursor-pointer border rounded-lg p-6 w-64 h-28 transition-all duration-200
            ${
              selectedRole === "student"
                ? "border-indigo-500 shadow-md"
                : "border-gray-200 hover:border-indigo-400 hover:shadow"
            }`}
        >
          <h3 className="text-lg font-semibold">I’m a Student</h3>
          <p className="text-sm text-gray-500 mt-2">
            Join polls and submit responses.
          </p>
        </motion.div>

        {/* Teacher Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          onClick={() => setSelectedRole("teacher")}
          className={`cursor-pointer border rounded-lg p-6 w-64 h-28 transition-all duration-200
            ${
              selectedRole === "teacher"
                ? "border-indigo-500 shadow-md"
                : "border-gray-200 hover:border-indigo-400 hover:shadow"
            }`}
        >
          <h3 className="text-lg font-semibold">I’m a Teacher</h3>
          <p className="text-sm text-gray-500 mt-2">
            Create polls and view results live.
          </p>
        </motion.div>
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        onClick={handleContinue}
        disabled={loading}
        className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-[#8F64E1] to-[#1D68BD] text-white font-medium cursor-pointer shadow-md hover:opacity-90 transition-all"
      >
        {loading ? "Loading..." : "Continue"}
      </motion.button>
    </div>
  );
}
