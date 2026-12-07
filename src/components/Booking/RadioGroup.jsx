import "../../styles/RadioGroup.css";

const RadioGroup = ({ label, name, options, value, onChange }) => {
    return (
        <fieldset className="radio-group">
            <legend>{label}</legend>

            {options.map((option) => (
                <label key={option.value}>
                    <input
                        type="radio"
                        name={name}
                        value={option.value}
                        checked={value === option.value}
                        onChange={onChange}
                    />

                    {option.label}
                </label>
            ))}
        </fieldset>
    );
};

export default RadioGroup;