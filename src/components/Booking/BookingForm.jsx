import TextField from "./TextField";
import Dropdown from "./Dropdown";
import RadioGroup from "./RadioGroup";
import TextArea from "./TextArea";
import React from "react";
import { seatingOptions, occasionOptions } from "../../data/formData";
import Button from "../Button";

const BookingForm = ({ availableTimes, dispatch }) => {
    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [date, setDate] = React.useState("");
    const [time, setTime] = React.useState("");
    const [numDiners, setNumDiners] = React.useState("");
    const [occasion, setOccasion] = React.useState("");
    const [seatingPreference, setSeatingPreference] = React.useState("");
    const [specialRequest, setSpecialRequest] = React.useState("");

    const handleDateChange = (e) => {
        const selectedDate = e.target.value;

        setDate(selectedDate);

        setTime("");

        const [year, month, day] = selectedDate.split("-");

        const dateObject = new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

        dispatch({
            type: "UPDATE_TIMES",
            date: dateObject,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            firstName,
            lastName,
            email,
            date,
            time,
            numDiners,
            occasion,
            seatingPreference,
            specialRequest,
        };

        const isSubmitted = window.submitAPI(formData);

        if (isSubmitted) {
            alert("Your reservation has been submitted!");
        } else {
            alert("Sorry, we couldn't submit your reservation. Please try again.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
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
                        onChange={handleDateChange}
                    />
                    <Dropdown
                        label="Time*"
                        name="time"
                        options={availableTimes.map(time => ({
                            label: time,
                            value: time,
                        }))}
                        value={time}
                        onChange={e => setTime(e.target.value)}
                    />
                </div>
                <TextField
                    label="Number of Diners*"
                    name="numDiners"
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

            <Button
                className="form-button"
                type="submit"
            >
                Reserve a Table
            </Button>
        </form>
    );
}

export default BookingForm;