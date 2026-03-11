import { useState } from "react";
import EditIcon from "../../../../components/Icons/Edit";
import CustomDialog from "../../../../components/CustomDialog";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useSelector } from "react-redux";
import StatusComponent from "../../../../components/StatusComponent";
import { format } from "date-fns";
import {
  updatePersonalInfo,
  updateFinancialInfo,
} from "../../../../services/dashboard/profile";
import { Alert, Snackbar } from "@mui/material";

interface PersonalFormValues {
  /* Disable inputs */
  firstName: string;
  lastName: string;
  email: string;
  nationality: string;
  dateOfBirth: string;
  gender: string;
  idType: string;
  idNumber: string;
  idExpiryDate: string;
  idscan: string;
  selfie: string;
  phoneNumber: string;
  /* Enable inputs */
  residentialAddress: string;
  digitalAddress: string;
  employmentStatus: string;
  employerName: string;
  employmentJobTitle: string;
}

interface FinancialFormValues {
  /* Enable inputs */
  annualIncome: string;
  totalAssets: string;
  sourceOfFunds: string;
  bankName: string;
  bankAccountNumber: string;
  nextOfKinFullName: string;
  nextOfKinContactNumber: string;
}

const personalValidationSchema = Yup.object({
  //phoneNumber: Yup.string().required("This field is required"),
  residentialAddress: Yup.string().required("This field is required"),
  digitalAddress: Yup.string().required("This field is required"),
  employmentStatus: Yup.string().required("This field is required"),
  employerName: Yup.string().required("This field is required"),
  employmentJobTitle: Yup.string().required("This field is required"),
});

const financialValidationSchema = Yup.object({
  annualIncome: Yup.string().required("This field is required"),
  totalAssets: Yup.string().required("This field is required"),
  sourceOfFunds: Yup.string().required("This field is required"),
  bankName: Yup.string().required("This field is required"),
  bankAccountNumber: Yup.string().required("This field is required"),
  nextOfKinFullName: Yup.string().required("This field is required"),
  nextOfKinContactNumber: Yup.string().required("This field is required"),
});

const ProfileInfo: React.FC = () => {
  const [editPersonal, setEditPersonal] = useState<any>(false);
  const [editFinancial, setEditFinancial] = useState<any>(false);
  const profileInfo = useSelector((state: any) => state.profile.profileInfo);
  //console.log(profileInfo);
  // State for the Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState<any>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<any>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<any>("success"); // 'success', 'error', 'info', 'warning'
  const [error, setError] = useState<string | null>(null);

  const handleOpenPersonalDialog = () => {
    setEditPersonal(true);
  };

  const handleClosePersonalDialog = () => {
    setEditPersonal(false);
  };

  const handleOpenFinancialDialog = () => {
    setEditFinancial(true);
  };

  const handleCloseFinancialDialog = () => {
    setEditFinancial(false);
  };

  const formikPersonal = useFormik<PersonalFormValues>({
    // Specify the FormValues interface
    initialValues: {
      /* Disable inputs */
      firstName: profileInfo?.firstname,
      lastName: profileInfo?.lastname,
      phoneNumber: profileInfo?.phonenumber,
      email: profileInfo?.email,
      nationality: profileInfo?.personalUserInfo?.nationality,
      dateOfBirth: format(
        profileInfo?.personalUserInfo?.dateOfBirth,
        "dd/MM/yyyy",
      ),
      gender: profileInfo?.personalUserInfo?.gender,
      idType: profileInfo?.personalUserInfo?.idType,
      idNumber: profileInfo?.personalUserInfo?.idNumber,
      idExpiryDate: format(
        profileInfo?.personalUserInfo?.idExpiryDate,
        "dd/MM/yyyy",
      ),
      idscan: profileInfo?.personalUserInfo?.idscanImage,
      selfie: profileInfo?.personalUserInfo?.selfie,
      /* Enable inputs */
      residentialAddress: profileInfo?.personalUserInfo?.residentialAddress,
      digitalAddress: profileInfo?.personalUserInfo?.digitalAddress,
      employmentStatus: profileInfo?.personalUserInfo?.employmentStatus,
      employerName: profileInfo?.personalUserInfo?.employerName,
      employmentJobTitle: profileInfo?.personalUserInfo?.employmentJobTitle,
    },
    validationSchema: personalValidationSchema,
    onSubmit: async (values, actions) => {
      console.log(JSON.stringify(values, null, 2));

      const personalInfos = {
        dateOfBirth: values.dateOfBirth,
        gender: values.gender,
        //phoneNumber: values.phoneNumber,
        nationality: values.nationality,
        idType: values.idType,
        idNumber: values.idNumber,
        idExpiryDate: values.idExpiryDate,
        idscan: values.idscan,
        selfie: values.selfie,
        residentialAddress: values.residentialAddress,
        digitalAddress: values.digitalAddress,
        employmentStatus: values.employmentStatus,
        employerName: values.employerName,
        employmentJobTitle: values.employmentJobTitle,
      };

      try {
        //setError(null);
        const response = await updatePersonalInfo(personalInfos);
        //console.log(response);
        handleClosePersonalDialog();
        setSnackbarMessage(response.message);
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
    },
  });

  const handleEmploymentStatus = (event: any) => {
    formikPersonal.setFieldValue("employmentStatus", event.target.value);
  };

  const formikFinancial = useFormik<FinancialFormValues>({
    // Specify the FormValues interface
    initialValues: {
      annualIncome: profileInfo?.financialUserInfo?.annualIncome,
      totalAssets: profileInfo?.financialUserInfo?.totalAssets,
      sourceOfFunds: profileInfo?.financialUserInfo?.sourceOfFunds,
      bankName: profileInfo?.financialUserInfo?.bankName,
      bankAccountNumber: profileInfo?.financialUserInfo?.bankAccountNumber,
      nextOfKinFullName: profileInfo?.financialUserInfo?.nextOfKinFullName,
      nextOfKinContactNumber:
        profileInfo?.financialUserInfo?.nextOfKinContactNumber,
    },
    validationSchema: financialValidationSchema,
    onSubmit: async (values, actions) => {
      console.log(JSON.stringify(values, null, 2));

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
        const response = await updateFinancialInfo(financialInfos);
        //console.log(response);
        handleCloseFinancialDialog();
        setSnackbarMessage(response.message);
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
    },
  });

  // Handler to close the Snackbar
  const handleCloseSnackbar = (event?: any, reason?: any) => {
    // Prevents closing if the user clicks away, if desired
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <div className="profile-info">
      <div className="profile-info-inner">
        <h2>My profile</h2>
        <div className="profile-info-inner-header">
          <div className="user-picture">
            <img
              src={profileInfo?.personalUserInfo.userSelfieImage}
              alt={profileInfo?.firstname + " " + profileInfo?.lastname}
            />
          </div>
          <div className="user-name">
            <h3>
              {profileInfo?.firstname} {profileInfo?.lastname}
            </h3>
            <ul>
              <li>{profileInfo?.email}</li>
              <li>{profileInfo?.phonenumber}</li>
              <li>
                <StatusComponent statusText={profileInfo?.status} />
              </li>
            </ul>
          </div>
        </div>
        <div className="profile-info-inner-personal">
          <div className="personal-header">
            <h4>Personal Information</h4>
            <button
              onClick={handleOpenPersonalDialog}
              className="btn-primary edit"
            >
              <span>Edit</span>
              <EditIcon width={18} height={18} color="#00ff83" />
            </button>
          </div>
          <div className="personal-listing">
            <ul className="item">
              <li>First Name</li>
              <li>{profileInfo?.firstname}</li>
            </ul>
            <ul className="item">
              <li>Last Name</li>
              <li>{profileInfo?.lastname}</li>
            </ul>
            <ul className="item">
              <li>Phone number</li>
              <li>{profileInfo?.phonenumber}</li>
            </ul>
            <ul className="item">
              <li>Gender</li>
              <li>{profileInfo?.personalUserInfo.gender}</li>
            </ul>
            <ul className="item">
              <li>Date de birth</li>
              <li>
                {format(
                  profileInfo?.personalUserInfo.dateOfBirth,
                  "dd/MM/yyyy",
                )}
              </li>
            </ul>
            <ul className="item">
              <li>Id type</li>
              <li>{profileInfo?.personalUserInfo.idType}</li>
            </ul>
            <ul className="item">
              <li>Id Number</li>
              <li>{profileInfo?.personalUserInfo.idNumber}</li>
            </ul>
            <ul className="item">
              <li>Id Expiry date</li>
              <li>
                {format(
                  profileInfo?.personalUserInfo.idExpiryDate,
                  "dd/MM/yyyy",
                )}
              </li>
            </ul>
            <ul className="item">
              <li>Nationality</li>
              <li>{profileInfo?.personalUserInfo.nationality}</li>
            </ul>
            <ul className="item">
              <li>Residential Address</li>
              <li>{profileInfo?.personalUserInfo.residentialAddress}</li>
            </ul>
            <ul className="item">
              <li>Digital Address</li>
              <li>{profileInfo?.personalUserInfo.digitalAddress}</li>
            </ul>
            <ul className="item">
              <li>Employment status</li>
              <li>{profileInfo?.personalUserInfo.employmentStatus}</li>
            </ul>
            <ul className="item">
              <li>Employer name</li>
              <li>{profileInfo?.personalUserInfo.employerName}</li>
            </ul>
            <ul className="item">
              <li>Employment Job Title</li>
              <li>{profileInfo?.personalUserInfo.employmentJobTitle}</li>
            </ul>
            <ul className="item">
              <li>Created At</li>
              <li>
                {format(
                  profileInfo?.personalUserInfo.createdAt,
                  "dd/MM/yyyy HH:mm:ss",
                )}
              </li>
            </ul>
            <ul className="item">
              <li>Updated At</li>
              <li>
                {format(
                  profileInfo?.personalUserInfo.updatedAt,
                  "dd/MM/yyyy HH:mm:ss",
                )}
              </li>
            </ul>
          </div>
        </div>
        {/* Edit personal infos dialog */}
        <CustomDialog
          isOpen={editPersonal}
          onClose={() => handleClosePersonalDialog()}
          title="Edit personal information"
          className="personal"
        >
          <form id="personal-user-info" onSubmit={formikPersonal.handleSubmit}>
            <div className="form-group width_1-3">
              <label htmlFor="firstName">First Name</label>
              <input
                name="firstname"
                id="firstName"
                type="text"
                value={formikPersonal.values.firstName}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="lastname">Last Name</label>
              <input
                name="lastname"
                id="lastname"
                type="text"
                value={formikPersonal.values.lastName}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="gender">Gender</label>
              <input
                name="gender"
                id="gender"
                type="text"
                value="male"
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="birthday">Date of birth</label>
              <input
                name="dateOfBirth"
                id="birthday"
                type="text"
                value={formikPersonal.values.dateOfBirth}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="nationality">Nationality</label>
              <input
                name="nationality"
                id="nationality"
                type="text"
                value={formikPersonal.values.nationality}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="phonenumber">Phone number</label>
              <input
                name="phonenumber"
                id="phonenumber"
                type="text"
                value="+22898403078"
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="idType">ID Type</label>
              <input
                name="idType"
                id="idType"
                type="text"
                value={formikPersonal.values.idType}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="idNumber">ID Number</label>
              <input
                name="idNumber"
                id="idNumber"
                type="text"
                value={formikPersonal.values.idNumber}
                disabled
              />
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="idExpiryDate">ID expiry date</label>
              <input
                name="idExpiryDate"
                id="idExpiryDate"
                type="text"
                value={formikPersonal.values.idExpiryDate}
                disabled
              />
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="residentialAddress">Residential address</label>
              <input
                name="residentialAddress"
                id="residentialAddress"
                type="text"
                onChange={formikPersonal.handleChange}
                onBlur={formikPersonal.handleBlur}
                value={formikPersonal.values.residentialAddress}
              />
              {formikPersonal.touched.residentialAddress &&
              formikPersonal.errors.residentialAddress ? (
                <p className="field-error">
                  {formikPersonal.errors.residentialAddress}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="digitalAddress">Digital address</label>
              <input
                name="digitalAddress"
                id="digitalAddress"
                type="text"
                onChange={formikPersonal.handleChange}
                onBlur={formikPersonal.handleBlur}
                value={formikPersonal.values.digitalAddress}
              />
              {formikPersonal.touched.digitalAddress &&
              formikPersonal.errors.digitalAddress ? (
                <p className="field-error">
                  {formikPersonal.errors.digitalAddress}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="employmentStatus">Employment status</label>
              <div className="select-wrapper">
                <select
                  id="employmentStatus"
                  name="employmentStatus"
                  value={formikPersonal.values.employmentStatus}
                  onChange={handleEmploymentStatus}
                  onBlur={formikPersonal.handleBlur}
                >
                  <option value="default">Select an employment status</option>
                  <option value="employee">Employee</option>
                  <option value="worker">Worker</option>
                  <option value="self-employed">Self-employed</option>
                  <option value="fixed-term">Fixed-term</option>
                  <option value="gig worker freelancer">
                    Gig Worker/Freelancer
                  </option>
                </select>
              </div>
              {formikPersonal.touched.employmentStatus &&
              formikPersonal.errors.employmentStatus ? (
                <p className="field-error">
                  {formikPersonal.errors.employmentStatus}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="employerName">Employer name</label>
              <input
                name="employerName"
                id="employerName"
                type="text"
                onChange={formikPersonal.handleChange}
                onBlur={formikPersonal.handleBlur}
                value={formikPersonal.values.employerName}
              />
              {formikPersonal.touched.employerName &&
              formikPersonal.errors.employerName ? (
                <p className="field-error">
                  {formikPersonal.errors.employerName}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="employmentJobTitle">Employement Job Title</label>
              <input
                name="employmentJobTitle"
                id="employmentJobTitle"
                type="text"
                onChange={formikPersonal.handleChange}
                onBlur={formikPersonal.handleBlur}
                value={formikPersonal.values.employmentJobTitle}
              />
              {formikPersonal.touched.employmentJobTitle &&
              formikPersonal.errors.employmentJobTitle ? (
                <p className="field-error">
                  {formikPersonal.errors.employmentJobTitle}
                </p>
              ) : null}
            </div>
          </form>
          <div className="dialog-actions">
            <button
              className="cancel"
              onClick={() => handleClosePersonalDialog()}
            >
              <span>Cancel</span>
            </button>
            <button className="update" type="submit" form="personal-user-info">
              <span>Update</span>
            </button>
          </div>
        </CustomDialog>
        <div className="profile-info-inner-financial">
          <div className="personal-header">
            <h4>Financial Information</h4>
            <button
              onClick={handleOpenFinancialDialog}
              className="btn-primary edit"
            >
              <span>Edit</span>
              <EditIcon width={18} height={18} color="#00ff83" />
            </button>
          </div>
          <div className="personal-listing">
            <ul className="item">
              <li>Annual income</li>
              <li>{profileInfo?.financialUserInfo?.annualIncome}</li>
            </ul>
            <ul className="item">
              <li>Total assets</li>
              <li>{profileInfo?.financialUserInfo?.totalAssets}</li>
            </ul>
            <ul className="item">
              <li>Source of funds</li>
              <li>{profileInfo?.financialUserInfo?.sourceOfFunds}</li>
            </ul>
            <ul className="item">
              <li>Bank name</li>
              <li>{profileInfo?.financialUserInfo?.bankName}</li>
            </ul>
            <ul className="item">
              <li>Bank account number</li>
              <li>{profileInfo?.financialUserInfo?.bankAccountNumber}</li>
            </ul>
            <ul className="item">
              <li>Next of kin full name</li>
              <li>{profileInfo?.financialUserInfo?.nextOfKinFullName}</li>
            </ul>
            <ul className="item">
              <li>Next of kin contact number</li>
              <li>{profileInfo?.financialUserInfo?.nextOfKinContactNumber}</li>
            </ul>
            <ul className="item">
              <li>Created At</li>
              <li>
                {profileInfo?.financialUserInfo?.createdAt &&
                  format(
                    profileInfo?.financialUserInfo?.createdAt,
                    "dd/MM/yyyy HH:mm:ss",
                  )}
              </li>
            </ul>
            <ul className="item">
              <li>Updated At</li>
              <li>
                {profileInfo?.financialUserInfo?.updatedAt &&
                  format(
                    profileInfo?.financialUserInfo?.updatedAt,
                    "dd/MM/yyyy HH:mm:ss",
                  )}
              </li>
            </ul>
          </div>
        </div>
        {/* Edit Financial infos dialog */}
        <CustomDialog
          isOpen={editFinancial}
          onClose={() => handleCloseFinancialDialog()}
          title="Edit financial information"
          className="personal"
        >
          <form id="financial-info" onSubmit={formikFinancial.handleSubmit}>
            <div className="form-group width_1-3">
              <label htmlFor="annualIncome">Annual income</label>
              <input
                name="annualIncome"
                id="annualIncome"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.annualIncome}
              />
              {formikFinancial.touched.annualIncome &&
              formikFinancial.errors.annualIncome ? (
                <p className="field-error">
                  {formikFinancial.errors.annualIncome}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="totalAssets">Total assets</label>
              <input
                name="totalAssets"
                id="totalAssets"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.totalAssets}
              />
              {formikFinancial.touched.totalAssets &&
              formikFinancial.errors.totalAssets ? (
                <p className="field-error">
                  {formikFinancial.errors.totalAssets}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-3">
              <label htmlFor="sourceOfFunds">Source of funds</label>
              <input
                name="sourceOfFunds"
                id="sourceOfFunds"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.sourceOfFunds}
              />
              {formikFinancial.touched.sourceOfFunds &&
              formikFinancial.errors.sourceOfFunds ? (
                <p className="field-error">
                  {formikFinancial.errors.sourceOfFunds}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="bankName">Bank name</label>
              <input
                name="bankName"
                id="bankName"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.bankName}
              />
              {formikFinancial.touched.bankName &&
              formikFinancial.errors.bankName ? (
                <p className="field-error">{formikFinancial.errors.bankName}</p>
              ) : null}
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="bankAccountNumber">Bank account number</label>
              <input
                name="bankAccountNumber"
                id="bankAccountNumber"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.bankAccountNumber}
              />
              {formikFinancial.touched.bankAccountNumber &&
              formikFinancial.errors.bankAccountNumber ? (
                <p className="field-error">
                  {formikFinancial.errors.bankAccountNumber}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="nextOfKinFullName">Next of kin full name</label>
              <input
                name="nextOfKinFullName"
                id="nextOfKinFullName"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.nextOfKinFullName}
              />
              {formikFinancial.touched.nextOfKinFullName &&
              formikFinancial.errors.nextOfKinFullName ? (
                <p className="field-error">
                  {formikFinancial.errors.nextOfKinFullName}
                </p>
              ) : null}
            </div>
            <div className="form-group width_1-2">
              <label htmlFor="nextOfKinContactNumber">
                Next of kin contact number
              </label>
              <input
                name="nextOfKinContactNumber"
                id="nextOfKinContactNumber"
                type="text"
                onChange={formikFinancial.handleChange}
                onBlur={formikFinancial.handleBlur}
                value={formikFinancial.values.nextOfKinContactNumber}
              />
              {formikFinancial.touched.nextOfKinContactNumber &&
              formikFinancial.errors.nextOfKinContactNumber ? (
                <p className="field-error">
                  {formikFinancial.errors.nextOfKinContactNumber}
                </p>
              ) : null}
            </div>
          </form>
          <div className="dialog-actions">
            <button
              className="cancel"
              onClick={() => handleCloseFinancialDialog()}
            >
              <span>Cancel</span>
            </button>
            <button className="update" type="submit" form="financial-info">
              <span>Update</span>
            </button>
          </div>
        </CustomDialog>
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
  );
};

export default ProfileInfo;
