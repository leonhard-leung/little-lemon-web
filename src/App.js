import './App.css';
import Header from "./components/Header/Header";
import Homepage from "./components/Homepage/Homepage";
import BookingPage from "./components/Booking/BookingPage";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import React from "react";

const initializeTimes = () => {
    return [
        "17:00",
        "18:00",
        "19:00",
        "20:00",
        "21:00",
        "22:00"
    ];
};

const updateTimes = (state, action) => {
    switch (action.type) {
        case "UPDATE_TIMES":
            return state;
        default:
            return state;
    }
};

function App() {
    const [availableTimes, dispatch] = React.useReducer(
        updateTimes,
        [],
        initializeTimes
    );

    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/booking" element={<BookingPage
                availableTimes={availableTimes} dispatch={dispatch} />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;
