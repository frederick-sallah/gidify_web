import React from "react";
import LoginLayout from "../../Layouts/UnAuthenticated/LoginLayout";
import { NavLink } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import LoginCarousel from "../../../components/LoginCarousel";
import ArrowLeftLong from "../../../components/Icons/ArrowLeftLong";

// Define the shape of your form values
interface FormValues {
  email: string;
}

// Define the validation schema using Yup
const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("This field is required"),
});

const ForgotPasswordPage: React.FC = () => {
  const formik = useFormik<FormValues>({
    // Specify the FormValues interface
    initialValues: {
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Handle form submission here
      console.log(JSON.stringify(values, null, 2));
    },
  });

  return (
    <LoginLayout>
      <div className="forgot-password-page">
        <div className="forgot-password-page-inner">
          <div className="forgot-password-page-inner-left">
            <LoginCarousel />
          </div>
          <div className="forgot-password-page-inner-right">
            <NavLink to="/login" className="close">
              <img src="/img/xmark.svg" alt="icon" />
            </NavLink>
            <h1>Forgot password</h1>
            <form className="form" onSubmit={formik.handleSubmit}>
              <div className="form-item">
                <label htmlFor="email">Email</label>
                <div
                  className={`input-wrapper ${formik.touched.email && formik.errors.email ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/envelope.svg" alt="icon" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                  />
                </div>
                {formik.touched.email && formik.errors.email ? (
                  <p className="field-error">{formik.errors.email}</p>
                ) : null}
              </div>
              <div className="form-item submit">
                <button type="submit">
                  <span>Send instructions</span>
                </button>
              </div>
            </form>
            <NavLink to="/login" className="back-button">
              <ArrowLeftLong width={16} height={16} color="#000" />
              <span>Back to login</span>
            </NavLink>
          </div>
        </div>
      </div>
    </LoginLayout>
  );
};

export default ForgotPasswordPage;
