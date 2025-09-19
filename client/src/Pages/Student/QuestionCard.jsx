import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

const socket = io("http://localhost:3000");

export default function QuestionCard() {
  const navigate = useNavigate();
  const [poll, setPoll] = useState(null);
  const [time, setTime] = useState(0);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [results, setResults] = useState(null);

  // ✅ Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

  // Fetch active poll
  useEffect(() => {
    const fetchPoll = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/polls/active");
        const pollData = res.data.data;
        setPoll(pollData);
        setTime(pollData.timeLimit);

        // Join socket room
        socket.emit("join-poll", pollData._id);
      } catch (err) {
        setMessage("No active poll right now.");
      }
    };
    fetchPoll();
  }, []);

  // Countdown
  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => setTime((t) => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [time]);

  // Socket listeners
  useEffect(() => {
    socket.on("poll-update", (data) => {
      setResults(data);
    });

    socket.on("response-error", (errMsg) => {
      setMessage("❌ " + errMsg);
    });

    socket.on("response-success", (msg) => {
      setMessage("✅ " + msg);
      // redirect to results page
      navigate(`/poll/${poll._id}`);
    });

    return () => {
      socket.off("poll-update");
      socket.off("response-error");
      socket.off("response-success");
    };
  }, [poll, navigate]);

  // Submit response
  const handleSubmit = () => {
    if (!poll || selected === null) {
      setMessage("Please select an option first.");
      return;
    }
    if (!userId) {
      setMessage("❌ User not logged in.");
      return;
    }

    // ✅ Use MongoDB _id instead of custom id
    socket.emit("new-response", {
      pollId: poll._id,
      userId,
      selectedOption: poll.options[selected]._id, // FIXED
    });
  };

  if (!poll) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <p className="text-gray-500">{message || "Loading poll..."}</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-[500px]">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">Live Poll</h2>
          <div className="flex items-center space-x-1 text-red-500 font-semibold">
            <span>⏱</span>
            <span>00:{time.toString().padStart(2, "0")}</span>
          </div>
        </div>

        {/* Question */}
        <div className="rounded-md border border-gray-200 shadow-sm">
          <div className="bg-gradient-to-r from-gray-800 to-gray-500 text-white p-3 rounded-t-md font-medium">
            {poll.question}
          </div>

          <div className="p-4 space-y-3">
            {poll.options.map((opt, i) => (
              <button
                key={opt._id}
                onClick={() => setSelected(i)}
                className={`w-full flex items-center text-left p-3 rounded-md border transition 
                  ${
                    selected === i
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-200 bg-gray-100"
                  }`}
              >
                <span
                  className={`mr-2 w-6 h-6 flex items-center justify-center rounded-full border 
                    ${
                      selected === i
                        ? "bg-purple-600 text-white border-purple-600"
                        : "border-gray-400 text-gray-500"
                    }`}
                >
                  {i + 1}
                </span>
                {opt.text}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-8 text-right">
          <button
            onClick={handleSubmit}
            className="w-[30%] py-2 rounded-2xl bg-gradient-to-r from-[#8F64E1] to-[#1D68BD] text-white font-medium hover:opacity-90"
          >
            Submit
          </button>
        </div>

        {/* Message */}
        {message && (
          <p className="mt-4 text-sm text-center text-gray-600">{message}</p>
        )}

        {/* Live Results */}
        {results && (
          <div className="mt-6 p-4 border rounded-md bg-gray-50">
            <h3 className="font-semibold mb-2">Live Results</h3>
            {results.poll.options.map((opt) => {
              const total = results.totalResponses || 1;
              const percentage = ((opt.votes / total) * 100).toFixed(1);
              return (
                <div key={opt._id} className="mb-2">
                  <div className="flex justify-between text-sm">
                    <span>{opt.text}</span>
                    <span>
                      {opt.votes} votes ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded">
                    <div
                      className="h-2 bg-purple-500 rounded"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
