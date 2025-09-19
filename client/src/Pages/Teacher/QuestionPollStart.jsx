import React, { useState } from "react";
import Header from "../../components/QuestionPollStart/Header";
import PollContainer from "../../components/QuestionPollStart/PollContainer";
import ChatWindow from "../../components/Chat/ChatWindow";



function QuestionPollStart() {
  const [openChat, setOpenChat] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      <main className="flex justify-center items-start pt-24 pb-20">
        <PollContainer />
      </main>

      {/* Floating chat bubble */}
      <button
        aria-label="chat"
        onClick={() => setOpenChat(true)}
        className="fixed right-8 bottom-8 w-14 h-14 rounded-full bg-indigo-500/90 shadow-2xl flex items-center justify-center hover:scale-105 transform transition"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 15a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {openChat && <ChatWindow onClose={() => setOpenChat(false)} />}
    </div>
  );
}

export default QuestionPollStart;
