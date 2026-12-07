import "../../styles/TextArea.css";

const TextArea = ({ label, name, value, onChange, placeholder, rows = 4 }) => {
    return (
        <div className="text-area">
            <label htmlFor={name}>{label}</label>

            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
            />
        </div>
    );
};

export default TextArea;