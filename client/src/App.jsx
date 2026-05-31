import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Insert from "./Insert";
import Display from "./Display";
import Update from "./Update";

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route index element={<Insert/>}/>
          <Route path="/display" element={<Display/>}/>
          <Route path="/update" element={<Update/>}/>
          
          </Route>

        </Routes>

    </BrowserRouter>
  );
}

export default App;