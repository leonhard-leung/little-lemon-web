import './App.css';
import Header from "./components/Header/Header";
import Homepage from "./components/Homepage/Homepage";
import BookingPage from "./components/BookingPage";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
        <Header />
        <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/booking" element={<BookingPage />} />
        </Routes>
        <Footer />
    </>
  );
}

export default App;
