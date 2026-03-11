import React, { useEffect, useState } from "react";
import LoginLayout from "../../Layouts/UnAuthenticated/LoginLayout";
import { NavLink } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import LoginCarousel from "../../../components/LoginCarousel";
import OTPInput from "../../../components/OTP";
import ArrowLeftLong from "../../../components/Icons/ArrowLeftLong";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Alert, Snackbar } from "@mui/material";
import { post } from "../../../services/api";

interface FormValues {
  email: string;
  password: string;
}

// Define the validation schema using Yup
const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("This field is required"),
  password: Yup.string().required("This field is required"),
});

const LoginPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [verifCode, setVerifCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [otpShow, setOtpShow] = useState(false);
  // State for the Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState<any>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<any>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<any>("success"); // 'success', 'error', 'info', 'warning'

  // Redirect if the user is already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true }); // Redirect to dashboard
    }
  }, [isAuthenticated, navigate]);

  const formik = useFormik<FormValues>({
    // Specify the FormValues interface
    initialValues: {
      email: "assokasadate@gmail.com",
      password: "eldoS@d@te92",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      // Handle form submission here
      //console.log(JSON.stringify(values, null, 2));
      setOtpShow(true);
      try {
        //setError(null);
        const response = await post(
          "/auth/login",
          JSON.stringify(values, null, 2)
        );
        console.log(response.data);
        setVerifCode(response.data.code);
        setSnackbarMessage(response.data.message);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
      } catch (err: any) {
        setError(err.message || "An error occurred during login");
        /*  setSnackbarMessage(err.response.data.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        setSubmitting(false); */
      } finally {
        setSubmitting(false);
      }
    },
  });

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Handler to close the Snackbar
  const handleCloseSnackbar = (event?: any, reason?: any) => {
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
            <h1>{!otpShow ? "Login" : "Enter code"}</h1>
            {!otpShow ? (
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
                <div className="form-item">
                  <label htmlFor="password">Password</label>
                  <div
                    className={`input-wrapper ${formik.touched.password && formik.errors.password ? "has-error" : ""}`}
                  >
                    <span className="icon">
                      <img src="/img/eye.svg" alt="icon" />
                    </span>
                    <input
                      type={isVisible ? "text" : "password"}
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
                      onClick={toggleVisibility}
                    >
                      {isVisible ? (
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
                <div className="form-item forgot-password">
                  <NavLink to="/forgot-password">Forgot password?</NavLink>
                </div>
                <div className="form-item submit">
                  <button type="submit">
                    <span>Log In</span>
                  </button>
                </div>
                <div className="form-item link">
                  <p>
                    Don't have an account?
                    <NavLink to="/sign-up">Sign Up here</NavLink>
                  </p>
                </div>
              </form>
            ) : (
              <div className="opt-wrapper">
                <p>We sent you verification code to {formik.values.email}</p>
                <p>
                  <strong>Wrong email address?</strong>{" "}
                  <button onClick={() => setOtpShow(!otpShow)} type="button">
                    Edit
                  </button>
                </p>
                <OTPInput
                  OTPlength={5}
                  code={verifCode}
                  email={formik.values.email}
                />
                <button
                  type="button"
                  onClick={() => setOtpShow(!otpShow)}
                  className="back-button"
                >
                  <ArrowLeftLong width={16} height={16} color="#000" />
                  <span>Back to login</span>
                </button>
              </div>
            )}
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

export default LoginPage;
