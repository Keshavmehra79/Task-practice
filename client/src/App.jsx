import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Insert from "./Insert";
import Display from "./Display";
import Update from "./Update";
import MyEdit from "./MyEdit";

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route index element={<Insert/>}/>
          <Route path="/display" element={<Display/>}/>
          <Route path="/update" element={<Update/>}/>
          <Route path="/myedit/:id" element={<MyEdit/>}/>
          
          </Route>

        </Routes>

    </BrowserRouter>
  );
}

export default App;