import React from "react";

function PollOption({ index, label, percent, highlighted }) {
  const width = `${Math.max(6, Math.min(100, percent))}%`;

  return (
    <div className="flex items-center gap-4">
      <div className="w-10 flex-shrink-0">
        <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-medium">
          {index}
        </div>
      </div>

      <div className="flex-1">
        <div
          className={`relative py-3 px-4 rounded-lg border ${
            highlighted ? "border-indigo-300" : "border-gray-200"
          } bg-white`}
        >
          <div className="h-3 rounded-md overflow-hidden bg-gray-100 mt-1">
            <div
              className={`h-full rounded-md transition-all duration-500 ${
                highlighted ? "bg-indigo-500" : "bg-indigo-400"
              }`}
              style={{ width }}
            />
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="text-sm font-medium text-gray-700">{label}</div>
            <div className="text-sm font-semibold text-gray-700">{percent}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PollOption;
