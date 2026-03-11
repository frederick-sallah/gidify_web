import React, {
  useRef,
  useState,
  type KeyboardEvent,
  type ChangeEvent,
} from "react";
import CountdownTimer from "./CountDownTimer";
import ArrowRightLong from "./Icons/ArrowRightLong";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getProfile } from "../services/dashboard/profile";
import { setProfileInfo } from "../store/profileSlice";

// Define the types for the component's props
type OTPInputProps = {
  OTPlength: number;
  code: any;
  email: any;
};

const TIMEOUT_DURATION = 120;

const OTPInput: React.FC<OTPInputProps> = ({
  OTPlength,
  code,
  email,
}: OTPInputProps) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState<string[]>(new Array(OTPlength).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const { isExpired, formattedTime, startTimer } =
    CountdownTimer(TIMEOUT_DURATION);
  const { checkCode } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    index: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { value } = event.target;
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last character
    setOtp(newOtp);

    // Move focus to the next input if a digit was entered
    if (value && index < OTPlength - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      // Move focus to the previous input on backspace if current is empty
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    // Implement your API call to request a new OTP here
    console.log("Resending OTP...");
    // After successful API call, restart the timer
    startTimer(TIMEOUT_DURATION);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length === OTPlength && !isExpired) {
      console.log("Submitted OTP:", fullOtp);
      const validationData = {
        email: email,
        code: code,
      };
      try {
        setError(null);
        const response = await checkCode(validationData);
        console.log(response);
        /* Set profile info */
        const getUserProfile = async () => {
          try {
            const response = await getProfile();
            dispatch(setProfileInfo(response.data));
            //console.log(response);
          } catch (err: any) {
            console.log(err);
          }
        };
        getUserProfile();
        navigate("/dashboard"); // Redirect on success
      } catch (err: any) {
        setError(err.message || "An error occurred during verification code");
      }
    } else if (isExpired) {
      alert("OTP expired. Please resend.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="otp-inputs">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el: any) => (inputsRef.current[index] = el)}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="otp-input-box"
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
      <button
        type="submit"
        disabled={otp.join("").length !== OTPlength}
        className="submit-button"
      >
        Verify code <ArrowRightLong width={16} height={16} color="#fff" />
      </button>
      <div className="timer-section">
        {isExpired ? (
          <p>Didn't receive code? </p>
        ) : (
          <p>
            <strong>Time Remaining : {formattedTime}</strong>
          </p>
        )}
        <button
          type="button"
          onClick={handleResend}
          disabled={!isExpired}
          className={`resend-button ${isExpired ? "active" : "disabled"}`}
        >
          Resend OTP
        </button>
      </div>
    </form>
  );
};

export default OTPInput;
