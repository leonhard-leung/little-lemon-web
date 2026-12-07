import "../../styles/TextField.css";

const TextField = ({ label, type = "text", name, value, onChange, placeholder}) => {
    return (
        <div className="text-field">
            <label htmlFor={name}>{label}</label>
            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />
        </div>
    );
};

export default TextField;