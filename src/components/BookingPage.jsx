import "../styles/BookingPage.css";
import TextField from "./TextField";
import Dropdown from "./Dropdown";
import RadioGroup from "./RadioGroup";
import TextArea from "./TextArea";
import React from "react";
import { seatingOptions, occasionOptions } from "../data/formData";

const BookingPage = () => {
    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [date, setDate] = React.useState("");
    const [time, setTime] = React.useState("");
    const [numDiners, setNumDiners] = React.useState("");
    const [occasion, setOccasion] = React.useState("");
    const [seatingPreference, setSeatingPreference] = React.useState("");
    const [specialRequest, setSpecialRequest] = React.useState("");

    return (
        <main className="booking-page-container grid">
            <div className="booking-page-heading">
                <h1>Reserve a Table</h1>
                <h2>Book your table and enjoy a taste of the Mediterranean</h2>
            </div>

            <form>
                <fieldset className="form-section">
                    <legend>Personal Information</legend>

                    <div className="form-row">
                        <TextField
                            label="First Name*"
                            name="firstName"
                            value={firstName}
                            onChange={e => setFirstName(e.target.value)}
                        />
                        <TextField
                            label="Last Name*"
                            name="lastName"
                            value={lastName}
                            onChange={e => setLastName(e.target.value)}
                        />
                    </div>
                    <TextField
                        label="Email Address*"
                        type="email"
                        name="emailAddress"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </fieldset>

                <fieldset className="form-section">
                    <legend>Reservation Details</legend>

                    <div className="form-row">
                        <TextField
                            label="Date*"
                            type="date"
                            name="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                        <TextField
                            label="Time*"
                            type="time"
                            name="time"
                            value={time}
                            onChange={e => setTime(e.target.value)}
                        />
                    </div>
                    <TextField
                        label="Number of Diners*"
                        type="number"
                        value={numDiners}
                        onChange={e => setNumDiners(e.target.value)}
                    />
                </fieldset>

                <fieldset className="form-section">
                    <legend>Additional Preferences</legend>

                    <Dropdown
                        label="Occasion*"
                        name="occasion"
                        options={occasionOptions}
                        value={occasion}
                        onChange={e => setOccasion(e.target.value)}
                    />
                    <RadioGroup
                        label="Seating Preference*"
                        name="seatingPreference"
                        options={seatingOptions}
                        value={seatingPreference}
                        onChange={e => setSeatingPreference(e.target.value)}
                    />
                    <TextArea
                        label="Special Requests"
                        name="specialRequests"
                        placeholder="Let us know if you have any special requests..."
                        value={specialRequest}
                        onChange={e => setSpecialRequest(e.target.value)}
                    />
                </fieldset>
            </form>
        </main>
    );
}

export default BookingPage;