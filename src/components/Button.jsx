import "../styles/Button.css";

const Button = ({ children, className, onClick, type ="button" }) => {
    return (
      <button
          className={className}
          type={type}
          onClick={onClick}
      >
          {children}
      </button>
    );
}

export default Button;