import { useState } from "react";
import { motion } from "framer-motion";

export default function Kickout() {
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
        You’ve been Kicked out !
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-gray-500 mt-2 max-w-md"
      >
        Looks like the teacher had removed you from the poll system .Please Try
        again sometime.
      </motion.p>
    </div>
  );
}
