import { useState } from "react";
import DashboardLayout from "../../../Layouts/Authenticated/DashboardLayout";
import { Formik, Form, type FormikHelpers } from "formik";
import { type FormValues, validationSchemas } from "../../../../types/types";
import Step1 from "./Steps/Step1";
import Step2 from "./Steps/Step2";
import Step3 from "./Steps/Step3";
import UserIcon from "../../../../components/Icons/User";
import ArrowUpLeft from "../../../../components/Icons/ArrowUpLeft";
import ArrowUpRight from "../../../../components/Icons/ArrowUpRight";
import FinanceIcon from "../../../../components/Icons/Finance";
import SummaryIcon from "../../../../components/Icons/Summary";
import { Alert, Snackbar } from "@mui/material";
import {
  updatePersonalInfo,
  updateFinancialInfo,
} from "../../../../services/dashboard/profile";
import ProfileInfo from "./ProfileInfo";
import { base64ToFile } from "../../../../utils/base64ToFile";
import { useSelector } from "react-redux";

const steps = [Step1, Step2, Step3];

const ProfilePage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<any>(0);
  const [tempFile, setTempFile] = useState<any>("");
  const profileInfo = useSelector((state: any) => state.profile.profileInfo);
  /* const [status, setStatus] = useState("");
  const dispatch = useDispatch(); */

  /* Get user profile infos */
  /* useEffect(() => {
    const getUserProfile = async () => {
      try {
        const response = await getProfile();
        dispatch(setProfileInfo(response.data));
        console.log(response);
        setStatus(response.data.status);
      } catch (err: any) {
        console.log(err);
      }
    };

    getUserProfile();
  }, []); */

  const initialValues: FormValues = {
    gender: "male",
    dateOfBirth: "",
    //phoneNumber: "",
    idType: "ID Card",
    idNumber: "",
    nationality: "",
    idExpiryDate: "",
    idscan: "",
    selfie: "",
    /*  emergencyContactName: "",
    emergencyContactNumber: "", */
    residentialAddress: "",
    digitalAddress: "",
    employmentStatus: "",
    employerName: "",
    //employmentIndustry: "",
    employmentJobTitle: "",
    annualIncome: "",
    totalAssets: "",
    sourceOfFunds: "",
    bankName: "",
    //bankBranchName: "",
    bankAccountNumber: "",
    //mobileMoneyNumber: "",
    nextOfKinFullName: "",
    nextOfKinContactNumber: "",
  };
  const [error, setError] = useState<string | null>(null);
  //const { values }: any = useFormikContext();

  // State for the Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState<any>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<any>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<any>("success"); // 'success', 'error', 'info', 'warning'

  const currentValidationSchema = validationSchemas[currentStep];
  const StepComponent = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  const getStepInfo = (id: any) => {
    switch (id) {
      case 0:
        return (
          <div className="wrapper">
            <div className="icon">
              <UserIcon width={16} height={16} color="#9c9f9f" />
            </div>
            <ul>
              <li>Tell us about your self</li>
              <li>Personal infos</li>
            </ul>
          </div>
        );
      case 1:
        return (
          <div className="wrapper">
            <div className="icon">
              <FinanceIcon width={16} height={16} color="#9c9f9f" />
            </div>
            <ul>
              <li>Tell us a little about your finances.</li>
              <li>Financial infos</li>
            </ul>
          </div>
        );
      case 2:
        return (
          <div className="wrapper">
            <div className="icon">
              <SummaryIcon width={16} height={16} color="#9c9f9f" />
            </div>
            <ul>
              <li>Summary of the information provided</li>
              <li>Overview</li>
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  const handleNext = async (values: FormValues) => {
    // Validate current step fields before proceeding
    try {
      await currentValidationSchema.validate(values, {
        abortEarly: false,
      });
      setCurrentStep((prev: number) => prev + 1);
    } catch (errors) {
      // Formik handles error display automatically if configured correctly
      console.log(errors);
    }
  };

  const handleBack = () => setCurrentStep((prev: number) => prev - 1);

  const handleSubmit = async (
    values: FormValues,
    actions: FormikHelpers<FormValues>,
  ) => {
    if (isLastStep) {
      if (values.selfie) {
        try {
          const file = await base64ToFile(values.selfie, "user-selfie.png");
          setTempFile(file);
          console.log("Submitting file:", file);
        } catch (error) {
          console.error("Error converting base64 to file:", error);
        }
      }

      const personalInfos = {
        dateOfBirth: values.dateOfBirth,
        gender: values.gender,
        //phoneNumber: values.phoneNumber,
        nationality: values.nationality,
        idType: values.idType,
        idNumber: values.idNumber,
        idExpiryDate: values.idExpiryDate,
        idscan: values.idscan,
        selfie: tempFile,
        residentialAddress: values.residentialAddress,
        digitalAddress: values.digitalAddress,
        employmentStatus: values.employmentStatus,
        employerName: values.employerName,
        employmentJobTitle: values.employmentJobTitle,
      };

      //console.log(personalInfos);

      const financialInfos = {
        annualIncome: values.annualIncome,
        totalAssets: values.totalAssets,
        sourceOfFunds: values.sourceOfFunds,
        bankName: values.bankName,
        bankAccountNumber: values.bankAccountNumber,
        nextOfKinFullName: values.nextOfKinFullName,
        nextOfKinContactNumber: values.nextOfKinContactNumber,
      };

      try {
        //setError(null);
        const response1 = await updatePersonalInfo(personalInfos);
        const response2 = await updateFinancialInfo(financialInfos);
        //console.log(response1);
        //console.log(response2);
        setSnackbarMessage(response1.message);
        setSnackbarMessage(response2.message);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
      } catch (err: any) {
        setError(
          err.message || "An error occurred during updating personal info",
        );
        setSnackbarMessage(err.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        actions.setSubmitting(false);
      } finally {
        actions.setSubmitting(false);
      }
    } else {
      handleNext(values);
      actions.setSubmitting(false);
    }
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
    <DashboardLayout>
      {profileInfo?.status === "REGISTERED" ? (
        <div className="profile-steps page-content">
          <div className="banner">
            <h1>Fill your informations to validate your account</h1>
            <p>Follow the simple {steps.length} steps to complete</p>
          </div>
          <Formik
            initialValues={initialValues}
            validationSchema={currentValidationSchema} // Only validate current step's schema
            onSubmit={handleSubmit}
          >
            {(formikProps) => (
              <Form className="profile-form">
                <div className="profile-form-indicator">
                  {steps.map((Step: any, index: number) => (
                    <div
                      key={index}
                      className={`indicator-item ${index === currentStep ? "active" : "inactive"} ${index < currentStep ? "complete" : ""}`}
                    >
                      {getStepInfo(index)}
                    </div>
                  ))}
                </div>
                <div className="profile-form-content">
                  <div className="steps">
                    <StepComponent formik={formikProps} />
                  </div>
                  <div className="navigation">
                    {currentStep > 0 && (
                      <button
                        className="prev"
                        type="button"
                        onClick={handleBack}
                      >
                        <ArrowUpLeft width={16} height={16} color="#3e4049" />
                        <span>Previous</span>
                      </button>
                    )}
                    <button
                      className="next"
                      type="submit"
                      disabled={formikProps.isSubmitting}
                    >
                      {isLastStep ? "Submit" : "Next"}
                      <ArrowUpRight width={16} height={16} color="#fff" />
                    </button>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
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
      ) : (
        <ProfileInfo />
      )}
    </DashboardLayout>
  );
};

export default ProfilePage;
