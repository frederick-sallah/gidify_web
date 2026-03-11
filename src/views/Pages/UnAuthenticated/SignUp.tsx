import React, { useEffect, useState } from "react";
import ReactFlagsSelect from "react-flags-select";
import countryList from "react-select-country-list";
import LoginLayout from "../../Layouts/UnAuthenticated/LoginLayout";
import { NavLink } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import LoginCarousel from "../../../components/LoginCarousel";
import { userRegistration } from "../../../services/auth/auth-service";
import { Alert, Snackbar } from "@mui/material";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getCountryCodeFromIP } from "../../../utils/geolocation";
import PhoneInput from "react-phone-number-input";

// Define the shape of your form values
interface FormValues {
  firstname: string;
  lastname: string;
  email: string;
  phonenumber: string;
  country: string;
  password: string;
  confirmPassword: string;
}

// Define the validation schema using Yup
const validationSchema = Yup.object({
  firstname: Yup.string()
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("This field is required"),
  lastname: Yup.string()
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("This field is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("This field is required"),
  phonenumber: Yup.string().required("This field is required"),
  country: Yup.string().required("This field is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password requires at least one lowercase letter")
    .matches(/[A-Z]/, "Password requires at least one uppercase letter")
    .matches(/[0-9]/, "Password requires at least one number")
    .matches(
      /[\^$*.\[\]{}\(\)?\\"\!@#%&\/\',<>\:;|_~`]/,
      "Password requires at least one special character",
    )
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), ""], "Passwords must match") // This is the core logic
    .required("Confirm password is required"),
});

const SignUpPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState("");
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const [isVisibleConfPassword, setIsVisibleConfPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // State for the Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // 'success', 'error', 'info', 'warning'

  /* Get country */
  useEffect(() => {
    const fetchUserCountry = async () => {
      //setIsLoading(true);
      const countryCode = await getCountryCodeFromIP();
      if (countryCode) {
        setSelectedCountry(countryCode);
        const countryName = countryList().getLabel(countryCode);
        formik.setFieldValue("country", countryName + "(" + countryCode + ")");
      }
      //setIsLoading(false);
    };

    fetchUserCountry();
  }, []);

  // Redirect if the user is already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true }); // Redirect to dashboard
    }
  }, [isAuthenticated, navigate]);

  const formik = useFormik<FormValues>({
    // Specify the FormValues interface
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      phonenumber: "",
      country: selectedCountry,
      password: "",
      confirmPassword: "",
    },
    validationSchema: validationSchema,

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      delete values.confirmPassword;
      console.log(JSON.stringify(values, null, 2));
      try {
        const response = await userRegistration(
          JSON.stringify(values, null, 2),
        );
        //console.log(response.message);
        setSnackbarMessage(response.message);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        resetForm();
        setSubmitting(false);
      } catch (err: any) {
        setError(err);
        //console.log(err.response.data.message);
        setSnackbarMessage(err.response.data.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        setSubmitting(false);
      }
    },
  });

  const selectCountry = (code: any) => {
    setSelectedCountry(code);
    const countryName = countryList().getLabel(code);
    //console.log(countryName + " (" + code + ")");
    formik.setFieldValue("country", countryName + " (" + code + ")");
  };

  const selectPhoneNumber = (number: any) => {
    setPhoneNumber(number);
    formik.setFieldValue("phonenumber", number);
  };

  const toggleVisibilityPassword = () => {
    setIsVisiblePassword(!isVisiblePassword);
  };

  const toggleVisibilityConfPassword = () => {
    setIsVisibleConfPassword(!isVisibleConfPassword);
  };

  // Handler to close the Snackbar
  const handleCloseSnackbar = (event: any, reason: any) => {
    // Prevents closing if the user clicks away, if desired
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <LoginLayout>
      <div className="login-page">
        <div className="login-page-inner">
          <div className="login-page-inner-left">
            <LoginCarousel />
          </div>
          <div className="login-page-inner-right">
            <NavLink to="/" className="close">
              <img src="/img/xmark.svg" alt="icon" />
            </NavLink>
            <h1>Sign Up</h1>
            <form className="form" onSubmit={formik.handleSubmit}>
              <div className="form-item half">
                <label htmlFor="firstname">First name</label>
                <div
                  className={`input-wrapper ${formik.touched.firstname && formik.errors.firstname ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/user.svg" alt="icon" />
                  </span>
                  <input
                    id="firstname"
                    type="text"
                    name="firstname"
                    placeholder="First name"
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.firstname}
                  />
                </div>
                {formik.touched.firstname && formik.errors.firstname ? (
                  <p className="field-error">{formik.errors.firstname}</p>
                ) : null}
              </div>
              <div className="form-item half">
                <label htmlFor="lastname">Last name</label>
                <div
                  className={`input-wrapper ${formik.touched.lastname && formik.errors.lastname ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/user.svg" alt="icon" />
                  </span>
                  <input
                    id="lastname"
                    type="text"
                    name="lastname"
                    placeholder="Last name"
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.lastname}
                  />
                </div>
                {formik.touched.lastname && formik.errors.lastname ? (
                  <p className="field-error">{formik.errors.lastname}</p>
                ) : null}
              </div>
              <div className="form-item">
                <label htmlFor="email">Email</label>
                <div
                  className={`input-wrapper ${formik.touched.email && formik.errors.email ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/envelope.svg" alt="icon" />
                  </span>
                  <input
                    id="email"
                    type="text"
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
              <div className="form-item">
                <label htmlFor="country">Phone number</label>
                <div
                  className={`input-wrapper ${formik.touched.phonenumber && formik.errors.phonenumber ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/phone.svg" alt="icon" />
                  </span>
                  <PhoneInput
                    id="phonenumber"
                    onChange={selectPhoneNumber}
                    value={formik.values.phonenumber}
                    name="phonenumber"
                  />
                </div>
                {formik.touched.phonenumber && formik.errors.phonenumber ? (
                  <p className="field-error">{formik.errors.phonenumber}</p>
                ) : null}
              </div>
              <div className="form-item">
                <label htmlFor="country">Country</label>
                <div
                  className={`input-wrapper ${formik.touched.country && formik.errors.country ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/flag-swallowtail.svg" alt="icon" />
                  </span>
                  <ReactFlagsSelect
                    className="menu-flags"
                    selected={selectedCountry}
                    onSelect={(code) => selectCountry(code)}
                    id="country"
                  />
                </div>
                {formik.touched.country && formik.errors.country ? (
                  <p className="field-error">{formik.errors.country}</p>
                ) : null}
              </div>

              <div className="form-item">
                <label htmlFor="password">Password</label>
                <div
                  className={`input-wrapper ${formik.touched.password && formik.errors.password ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/eye.svg" alt="icon" />
                  </span>
                  <input
                    id="password"
                    type={isVisiblePassword ? "text" : "password"}
                    name="password"
                    placeholder="Your password"
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                  />
                  <button
                    type="button"
                    className="toggle-eye"
                    onClick={toggleVisibilityPassword}
                  >
                    {isVisiblePassword ? (
                      <img src="/img/eye.svg" alt="icon" />
                    ) : (
                      <img src="/img/eye-slash.svg" alt="icon" />
                    )}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password ? (
                  <p className="field-error">{formik.errors.password}</p>
                ) : null}
              </div>
              <div className="form-item">
                <label htmlFor="pass-confirm">Password confirmation</label>
                <div
                  className={`input-wrapper ${formik.touched.confirmPassword && formik.errors.confirmPassword ? "has-error" : ""}`}
                >
                  <span className="icon">
                    <img src="/img/eye.svg" alt="icon" />
                  </span>
                  <input
                    id="pass-confirm"
                    type={isVisibleConfPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Your password"
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirmPassword}
                  />
                  <button
                    type="button"
                    className="toggle-eye"
                    onClick={toggleVisibilityConfPassword}
                  >
                    {isVisibleConfPassword ? (
                      <img src="/img/eye.svg" alt="icon" />
                    ) : (
                      <img src="/img/eye-slash.svg" alt="icon" />
                    )}
                  </button>
                </div>
                {formik.touched.confirmPassword &&
                formik.errors.confirmPassword ? (
                  <p className="field-error">{formik.errors.confirmPassword}</p>
                ) : null}
              </div>
              <div className="form-item submit">
                <button type="submit">
                  <span>Sign Up</span>
                </button>
              </div>
              <div className="form-item link">
                <p>
                  Already have an account?
                  <NavLink to="/login">Login</NavLink>
                </p>
              </div>
            </form>
            {/* Snackbar Component */}
            <Snackbar
              open={snackbarOpen}
              autoHideDuration={1000000}
              onClose={handleCloseSnackbar}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity}>
                {snackbarMessage}
              </Alert>
            </Snackbar>
          </div>
        </div>
      </div>
    </LoginLayout>
  );
};

export default SignUpPage;
