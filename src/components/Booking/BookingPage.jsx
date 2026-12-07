import "../../styles/BookingPage.css";
import BookingForm from "./BookingForm";

const BookingPage = ({ availableTimes, dispatch }) => {
    return (
        <main className="booking-page-container grid">
            <div className="booking-page-heading">
                <h1>Reserve a Table</h1>
                <h2>Book your table and enjoy a taste of the Mediterranean</h2>
            </div>

            <BookingForm
                availableTimes={availableTimes}
                dispatch={dispatch}
            />
        </main>
    );
};

export default BookingPage;
