import "../../styles/Dropdown.css";

const Dropdown = ({ label, name, options, value, onChange }) => {
    return (
        <div className="dropdown">
            <label htmlFor={name}>{label}</label>

            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
            >
                <option value="" disabled>
                    Select an option
                </option>

                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Dropdown;