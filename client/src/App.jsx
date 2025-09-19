import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./Pages/Teacher/Welcome";
import CreateQuestion from "./Pages/Teacher/CreateQuestion";
import QuestionPollStart from "./Pages/Teacher/QuestionPollStart";
import GetStart from "./Pages/Student/GetStart";
import QuestionCard from "./Pages/Student/QuestionCard";
import QuestionResult from "./Pages/Student/QuestionResult";
import Kickout from "./Pages/Student/Kickout";



const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} /> 
        <Route path="/create-question" element={<CreateQuestion />} />
        <Route path="/question-pollStart" element={<QuestionPollStart />} />
        <Route path="/getstart" element={<GetStart />} />
        <Route path="/questioncard" element={<QuestionCard />} />
        <Route path="/questionresult" element={<QuestionResult />} />
        <Route path="/Kickout" element={<Kickout />} />
      </Routes>
    </Router>
  );
};

export default App;
