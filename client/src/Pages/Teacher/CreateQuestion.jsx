import React, { useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000"); // Connect to backend

export default function CreateQuestion() {
  const [question, setQuestion] = useState("");
  const [timer, setTimer] = useState(60);
  const [options, setOptions] = useState([
    { id: 1, text: "", correct: false },
    { id: 2, text: "", correct: false },
  ]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const maxLen = 100;

  // Add Option
  const addOption = () => {
    const nextId = options.length ? Math.max(...options.map((o) => o.id)) + 1 : 1;
    setOptions([...options, { id: nextId, text: "", correct: false }]);
  };

  // Update Option
  const updateOption = (id, patch) => {
    setOptions(options.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };

  // Remove Option
  const removeOption = (id) => {
    setOptions(options.filter((o) => o.id !== id));
  };

  // Create Poll (API Integration)
  const handleCreatePoll = async () => {
    if (!question.trim()) {
      setMessage("Question cannot be empty.");
      return;
    }
    if (options.filter((o) => o.text.trim()).length < 2) {
      setMessage("At least 2 options required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:3000/api/polls", {
        question,
        options: options.map((o) => o.text), // backend expects plain text array
        timeLimit: timer,
        createdBy: "teacher123", // Replace with actual logged-in user
      });

      setMessage("✅ Poll created successfully!");
      setQuestion("");
      setOptions([
        { id: 1, text: "", correct: false },
        { id: 2, text: "", correct: false },
      ]);

      // Join socket room for this poll
      socket.emit("join-poll", res.data.data._id);

    } catch (err) {
      setMessage("❌ Error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased flex flex-col">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 py-12 flex-1">
        <header className="mb-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#7565D9] to-[#4D0ACD] text-white text-sm font-medium w-fit">
            Intervue Poll
          </div>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-gray-900">
            Let’s <span className="font-black">Get Started</span>
          </h1>

          <p className="mt-4 text-lg text-gray-500 max-w-2xl">
            Create and manage polls, ask questions, and monitor responses in real-time.
          </p>
        </header>

        {/* Question */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Enter your question</h3>

            {/* Timer Dropdown */}
            <div className="relative">
              <select
                className="appearance-none px-4 py-2 rounded-lg bg-gray-100 text-sm font-medium pr-8 shadow-sm"
                value={timer}
                onChange={(e) => setTimer(Number(e.target.value))}
              >
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={120}>120 seconds</option>
              </select>
            </div>
          </div>

          {/* Question Input */}
          <div className="bg-gray-100 rounded-md p-6 min-h-[140px] flex flex-col justify-between">
            <textarea
              value={question}
              maxLength={maxLen}
              onChange={(e) => setQuestion(e.target.value)}
              className="resize-none w-full bg-gray-100 text-lg leading-relaxed outline-none placeholder-gray-400"
              placeholder="Type your poll question here..."
              rows={4}
            />
            <div className="text-right text-sm text-gray-500">
              {question.length}/{maxLen}
            </div>
          </div>

          {/* Options */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-4">Edit Options</h4>

              <div className="space-y-4">
                {options.map((opt, idx) => (
                  <div key={opt.id} className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white font-semibold">
                      {idx + 1}
                    </div>

                    <input
                      value={opt.text}
                      onChange={(e) =>
                        updateOption(opt.id, { text: e.target.value })
                      }
                      placeholder="Option text"
                      className="flex-1 px-4 py-3 bg-gray-100 rounded-md outline-none"
                    />

                    <button
                      onClick={() => removeOption(opt.id)}
                      className="text-sm text-gray-400 hover:text-gray-600"
                      title="Remove option"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={addOption}
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-purple-300 text-purple-700 font-medium"
              >
                + Add More option
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Footer CTA */}
      <div className="border-t text-right bg-white">
        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
          {message && <span className="text-sm text-gray-600">{message}</span>}
          <button
            onClick={handleCreatePoll}
            disabled={loading}
            className="px-8 py-3 rounded-full text-white font-semibold shadow-lg transform hover:scale-[1.02] transition-all disabled:opacity-50"
            style={{
              background: "linear-gradient(90deg,#8F64E1,#1D68BD)",
              boxShadow: "0 10px 25px rgba(124,77,255,.18)",
            }}
          >
            {loading ? "Creating..." : "Ask Question"}
          </button>
        </div>
      </div>
    </div>
  );
}
