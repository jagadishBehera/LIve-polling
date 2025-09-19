import React from "react";
import PollOption from "../../components/QuestionPollStart/PollOption";

function ViewPollHistroy({ question, options }) {
  return (
    <div className="w-full max-w-3xl px-6 mb-12">
      <h2 className="text-xl font-semibold mb-6">Question</h2>

      <div className="bg-white border border-purple-200 rounded-xl shadow-sm">
        <div className="bg-gray-800/90 text-white rounded-tl-lg rounded-tr-lg px-5 py-4">
          <h3 className="text-sm font-semibold">{question}</h3>
        </div>

        <div className="p-6 space-y-4">
          {options.map((opt, idx) => (
            <PollOption
              key={idx}
              index={idx + 1}
              label={opt.label}
              percent={opt.percent}
              highlighted={opt.highlighted}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AllPollList() {
  const polls = [
    {
      question: "Which planet is known as the Red Planet?",
      options: [
        { label: "Mars", percent: 75, highlighted: true },
        { label: "Venus", percent: 5 },
        { label: "Jupiter", percent: 5 },
        { label: "Saturn", percent: 15 },
      ],
    },
    {
      question: "What is the largest mammal on Earth?",
      options: [
        { label: "Elephant", percent: 10 },
        { label: "Blue Whale", percent: 80, highlighted: true },
        { label: "Giraffe", percent: 5 },
        { label: "Hippopotamus", percent: 5 },
      ],
    },
    {
      question: "Which programming language is known as the backbone of the web?",
      options: [
        { label: "Python", percent: 15 },
        { label: "C++", percent: 5 },
        { label: "JavaScript", percent: 70, highlighted: true },
        { label: "Java", percent: 10 },
      ],
    },
  ];

  return (
    <div>
      {polls.map((poll, idx) => (
        <ViewPollHistroy
          key={idx}
          question={poll.question}
          options={poll.options}
        />
      ))}

      <div className="mt-10 flex justify-end">
        <button className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-medium">+ Ask a new question</span>
        </button>
      </div>
    </div>
  );
}

export default AllPollList;
