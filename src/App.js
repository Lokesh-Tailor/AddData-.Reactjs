import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Read from '../src/Components/Read';
import Create from '../src/Components/Create';
import Update from '../src/Components/Update';
// import c from '../src/Components/c';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Create />} />
        <Route path="/read" element={<Read />} />
        <Route path="/update" element={<Update />} />
        {/* <Route path="/c" element={<c />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
