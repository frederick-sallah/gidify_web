import * as Yup from "yup";

const SUPPORTED_FORMATS = ["image/jpeg", "image/png", "application/pdf"];

export interface FormValues {
  gender: string;
  dateOfBirth: string;
  //phoneNumber: string;
  idType: string;
  idNumber: string;
  nationality: string;
  idExpiryDate: string;
  idscan: any;
  selfie: any;
  /* emergencyContactName: string;
  emergencyContactNumber: string; */
  residentialAddress: string;
  digitalAddress: string;
  employmentStatus: string;
  employerName: string;
  //employmentIndustry: string;
  employmentJobTitle: string;
  annualIncome: string;
  totalAssets: string;
  sourceOfFunds: string;
  bankName: string;
  //bankBranchName: string;
  bankAccountNumber: string;
  //mobileMoneyNumber: string;
  nextOfKinFullName: string;
  nextOfKinContactNumber: string;
}

export const Step1Schema = Yup.object().shape({
  gender: Yup.string().required("Gender is required"),
  dateOfBirth: Yup.string().required("Date of birth is required"),
  nationality: Yup.string().required("Nationality is required"),
  //phoneNumber: Yup.string().required("Phone number is required"),
  idType: Yup.string().required("ID type is required"),
  idNumber: Yup.string().required("ID number is required"),
  idExpiryDate: Yup.string().required("Id expiry date is required"),
  idscan: Yup.mixed()
    .required("ID scan is required")
    .test(
      "fileSize",
      "File too large, max size is 2MB",
      (value: any) => value && value.size <= 2000000, // 2MB max size
    )
    .test(
      "fileFormat",
      "Unsupported Format",
      (value: any) => value && SUPPORTED_FORMATS.includes(value.type),
    ),
  selfie: Yup.string().required("The selfie is required"),
  /* emergencyContactName: Yup.string().required(
    "Emergency person name is required"
  ),
  emergencyContactNumber: Yup.string().required(
    "Emergency person number is required"
  ), */
  residentialAddress: Yup.string().required("Residential address is required"),
  digitalAddress: Yup.string().required("Digital address is required"),
});

export const Step2Schema = Yup.object().shape({
  employmentStatus: Yup.string().required("Employment status is required"),
  employerName: Yup.string().required("Employer name is required"),
  //employmentIndustry: Yup.string().required("Employment industry is required"),
  employmentJobTitle: Yup.string().required("Employment title is required"),
  annualIncome: Yup.string().required("Annual income is required"),
  totalAssets: Yup.string().required("Total assets is required"),
  sourceOfFunds: Yup.string().required("Source of funds is required"),
  bankName: Yup.string().required("Bank name is required"),
  //bankBranchName: Yup.string().required("Bank branch name is required"),
  bankAccountNumber: Yup.string().required("Bank account number is required"),
  //mobileMoneyNumber: Yup.string().required("Mobile money number is required"),
  nextOfKinFullName: Yup.string().required(
    "Next of kin full name status is required",
  ),
  nextOfKinContactNumber: Yup.string().required(
    "Next of kin contact number is required",
  ),
});

export const validationSchemas = [Step1Schema, Step2Schema];

export type StepProps = {
  formik: any;
};
