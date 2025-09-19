import React, { useState } from "react";

function ChatWindow({ onClose }) {
  const [tab, setTab] = useState("chat");

  const participants = [
    "Rahul Arora",
    "Pushpender Rautela",
    "Rijul Zalpuri",
    "Nadeem N",
    "Ashwin Sharma",
  ];

  const messages = [
    { id: 1, user: "User 1", text: "Hey There , how can I help?", type: "left" },
    { id: 2, user: "User 2", text: "Nothing bro..just chill!!!", type: "right" },
  ];

  return (
    <div className="fixed bottom-24 right-8 w-96 bg-white rounded-xl shadow-2xl border overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setTab("chat")}
          className={`flex-1 py-3 text-sm font-medium ${
            tab === "chat"
              ? "text-black border-b-2 border-purple-500"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setTab("participants")}
          className={`flex-1 py-3 text-sm font-medium ${
            tab === "participants"
              ? "text-black border-b-2 border-purple-500"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Participants
        </button>
      </div>

      {/* Chat Tab */}
      {tab === "chat" && (
        <div className="p-4 space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.type === "right" ? "items-end" : "items-start"
              }`}
            >
              <span className="text-xs font-semibold text-purple-600">
                {msg.user}
              </span>
              <div
                className={`mt-1 px-4 py-2 rounded-xl text-white text-sm max-w-[70%] ${
                  msg.type === "right" ? "bg-purple-500" : "bg-gray-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Participants Tab */}
      {tab === "participants" && (
        <div className="p-4">
          <div className="grid grid-cols-2 text-sm font-semibold text-gray-600 border-b pb-2 mb-2">
            <div>Name</div>
            <div>Action</div>
          </div>
          <div className="space-y-3">
            {participants.map((name, idx) => (
              <div key={idx} className="grid grid-cols-2 text-sm">
                <div className="text-gray-800">{name}</div>
                <button className="text-indigo-600 hover:underline text-left">
                  Kick out
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>
    </div>
  );
}

export default ChatWindow;
