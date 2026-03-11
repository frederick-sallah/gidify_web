import React, { type InputHTMLAttributes } from "react";

// Define the component's props interface, extending standard HTML input attributes
interface CardNumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value?: string;
  onChange: (value: string) => void;
}

const CardNumberInput: React.FC<CardNumberInputProps> = ({
  value,
  onChange,
  ...props
}) => {
  const formatCardNumber = (input: string): string => {
    // Remove all non-digit characters
    const digitsOnly = input.replace(/\D/g, "");
    // Group digits into fours with a space
    return digitsOnly.match(/.{1,4}/g)?.join(" ") || "";
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    const formattedValue = formatCardNumber(rawValue);
    // Pass the formatted value (with spaces) back to the parent component
    onChange(formattedValue);
  };

  return (
    <input
      type="text"
      value={value}
      onChange={handleInputChange}
      maxLength={19} // Max length for 16 digits + 3 spaces
      placeholder="Enter card number"
      // Add styling as needed
      style={{
        padding: "10px",
        fontSize: "16px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        width: "300px",
      }}
      {...props} // Spread any other standard input props (e.g., id, name, disabled)
    />
  );
};

export default CardNumberInput;
