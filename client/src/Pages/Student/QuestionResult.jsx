import { useState } from "react";
import { Clock } from "lucide-react";

export default function QuestionResult() {
  const [answers] = useState([
    { id: 1, text: "Mars", percentage: 75, correct: true },
    { id: 2, text: "Venus", percentage: 5 },
    { id: 3, text: "Jupiter", percentage: 5 },
    { id: 4, text: "Saturn", percentage: 15 },
  ]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-[500px]">
        {/* Question Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">Question 1</h2>
          <div className="flex items-center space-x-1 text-red-500 font-semibold">
            <Clock className="w-5 h-5" />
            <span>00:15</span>
          </div>
        </div>

        {/* Question Box */}
        <div className="rounded-md border border-gray-200 shadow-sm">
          <div className="bg-gradient-to-r from-gray-800 to-gray-600 text-white p-3 rounded-t-md font-medium">
            Which planet is known as the Red Planet?
          </div>

          <div className="divide-y border-t">
            {answers.map((ans) => (
              <div key={ans.id} className="relative p-3 flex items-center text-sm">
                {/* Background bar */}
                <div
                  className="absolute inset-0 rounded-sm"
                  style={{
                    width: `${ans.percentage}%`,
                    backgroundColor: ans.correct ? "#6c63ff" : "#a094ff",
                  }}
                ></div>

                {/* Content */}
                <div className="relative flex justify-between w-full">
                  <span className="flex items-center gap-2">
                    <span className="bg-white text-gray-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {ans.id}
                    </span>
                    {ans.text}
                  </span>
                  <span className="font-semibold">{ans.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer message */}
        <p className="mt-6 font-medium text-gray-800 text-center">
          Wait for the teacher to ask a new question..
        </p>
      </div>
    </div>
  );
}