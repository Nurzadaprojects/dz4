import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersList from "./pages/UserList";
import About from "./pages/About";
import Navbar from "./components/Navbar";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/users" element={<UsersList />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
