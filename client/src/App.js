import { BrowserRouter, Route, Routes } from "react-router-dom";
import Quiz from "./components/Quiz";
import Quiz1 from "./components/Quiz1";


function App() {
  return (
    <div className="bg-gradient-to-br from-violet-700 to-pink-700  h-screen flex justify-center items-center">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Quiz/>} />
          <Route path="/quiz" element={<Quiz1/>} />
        </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
