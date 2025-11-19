import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Field from "./pages/Field";
import Dex from "./pages/Dex";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Field />}></Route>
          <Route path="/field" element={<Field />}></Route>
          <Route path="/dex" element={<Dex />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
