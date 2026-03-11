import React from "react";
import { Field, ErrorMessage } from "formik";
import type { StepProps } from "../../../../../types/types";
//import PhoneInput from "react-phone-number-input";
//import { useFormikContext } from "formik";
import FormikPhoneInput from "../../../../../components/FormikPhoneInput";
//import { PatternFormat } from "react-number-format";

const Step2: React.FC<StepProps> = () => {
  //const { setFieldValue } = useFormikContext();
  //const [phoneNumber, setPhoneNumber] = useState("");
  //const [nextOfKinPhoneNumber, setNextOfKinPhoneNumber] = useState("");

  /* const selectPhoneNumber = (number: any) => {
    setPhoneNumber(number);
    setFieldValue("mobileMoneyNumber", number);
  }; */

  /* const selectNextOfKinPhoneNumber = (number: any) => {
    setNextOfKinPhoneNumber(number);
    setFieldValue("nextOfKinContactNumber", number);
  }; */

  return (
    <div className="form-wrapper">
      <div className="form-item width_1-2">
        <label htmlFor="employmentStatus">Employment status</label>
        <div className="select-wrapper">
          <Field id="employmentStatus" as="select" name="employmentStatus">
            <option value="default">Select an employment status</option>
            <option value="employee">Employee</option>
            <option value="worker">Worker</option>
            <option value="self-employed">Self-employed</option>
            <option value="fixed-term">Fixed-term</option>
            <option value="gig worker freelancer">Gig Worker/Freelancer</option>
          </Field>
        </div>
        <ErrorMessage
          className="error"
          name="employmentStatus"
          component="span"
        />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="employerName">Employer Name</label>
        <Field id="employerName" name="employerName" type="text" />
        <ErrorMessage className="error" name="employerName" component="span" />
      </div>
      {/* <div className="form-item width_1-2">
        <label htmlFor="employmentIndustry">Employer Industry</label>
        <Field name="employmentIndustry" type="text" />
        <ErrorMessage
          className="error"
          name="employmentIndustry"
          component="span"
        />
      </div> */}
      <div className="form-item width_1-2">
        <label htmlFor="employmentJobTitle">Employment Job Title</label>
        <Field id="employmentJobTitle" name="employmentJobTitle" type="text" />
        <ErrorMessage
          className="error"
          name="employmentJobTitle"
          component="span"
        />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="annualIncome">Annual Income</label>
        <Field id="annualIncome" name="annualIncome" type="text" />
        <ErrorMessage className="error" name="annualIncome" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="totalAssets">Total Assets</label>
        <Field id="totalAssets" name="totalAssets" type="text" />
        <ErrorMessage className="error" name="totalAssets" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="sourceOfFunds">Source of Funds</label>
        <Field id="sourceOfFunds" name="sourceOfFunds" type="text" />
        <ErrorMessage className="error" name="sourceOfFunds" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="bankName">Bank Name</label>
        <Field id="bankName" name="bankName" type="text" />
        <ErrorMessage className="error" name="bankName" component="span" />
      </div>
      {/* <div className="form-item width_1-2">
        <label htmlFor="bankBranchName">Bank Branch Name</label>
        <Field name="bankBranchName" type="text" />
        <ErrorMessage
          className="error"
          name="bankBranchName"
          component="span"
        />
      </div> */}
      <div className="form-item width_1-2">
        <label htmlFor="bankAccountNumber">Bank Account Number</label>
        <Field id="bankAccountNumber" name="bankAccountNumber" type="text" />
        {/* <PatternFormat
          format="#### #### #### ####"
          value=""
          mask=" "
          onValueChange={(values) => {
            setFieldValue("bankAccountNumber", values.value);
          }}
          name="bankAccountNumber"
          placeholder="0000 0000 0000 0000"
          className="card-number-input"
          type="tel" // Use type="tel" for better mobile keyboard experience
        /> */}
        <ErrorMessage
          className="error"
          name="bankAccountNumber"
          component="span"
        />
      </div>
      {/* <div className="form-item width_1-2">
        <label htmlFor="mobileMoneyNumber">Mobile Money Number</label>
        <PhoneInput
          placeholder="Enter phone number"
          value={phoneNumber}
          onChange={selectPhoneNumber}
        />
        <ErrorMessage
          className="error"
          name="mobileMoneyNumber"
          component="span"
        />
      </div> */}
      <div className="form-item width_1-2">
        <label htmlFor="nextOfKinFullName">Next of kin Fullname</label>
        <Field id="nextOfKinFullName" name="nextOfKinFullName" type="text" />
        <ErrorMessage
          className="error"
          name="nextOfKinFullName"
          component="span"
        />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="nextOfKinContactNumber">
          Next of kin Contact Number
        </label>
        <FormikPhoneInput
          id="nextOfKinContactNumber"
          label="Phone Number"
          name="nextOfKinContactNumber"
        />
        {/* <PhoneInput
          placeholder="Enter phone number"
          value={nextOfKinPhoneNumber}
          onChange={selectNextOfKinPhoneNumber}
        /> 
        <ErrorMessage
          className="error"
          name="nextOfKinContactNumber"
          component="span"
        />*/}
      </div>
    </div>
  );
};

export default Step2;
