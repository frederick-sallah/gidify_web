import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css"; // Import the CSS
import { useField } from "formik";

const FormikPhoneInput = ({ ...props }) => {
  const [field, meta, helpers] = useField(props?.name);
  const { setValue } = helpers;

  return (
    <div>
      <PhoneInput
        {...field}
        {...props}
        placeholder="Enter phone number"
        value={field?.value}
        onChange={(value) => {
          setValue(value); // Manually set the Formik field value
        }}
        onBlur={() => {
          helpers.setTouched(true); // Manually set touched on blur
        }}
      />
      {meta.touched && meta.error ? (
        <div className="error">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default FormikPhoneInput;
