import React from "react";
import type { StepProps } from "../../../../../types/types";
import { useFormikContext } from "formik";
import { format } from "date-fns";

const Step3: React.FC<StepProps> = () => {
  const { values }: any = useFormikContext();
  const birthDate = format(values.dateOfBirth, "dd/MM/yyyy");
  const idExpiredDate = format(values.idExpiryDate, "dd/MM/yyyy");
  return (
    <div className="form-wrapper">
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Gender :</li>
          <li>{values.gender}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Date of birth :</li>
          <li>{birthDate}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Nationality :</li>
          <li>{values.nationality}</li>
        </ul>
      </div>
      {/* <div className="form-item width_1-2">
        <ul className="view">
          <li>Phone number :</li>
          <li>{values.phoneNumber}</li>
        </ul>
      </div> */}
      <div className="form-item width_1-2">
        <ul className="view">
          <li>ID Type :</li>
          <li>{values.idType}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>ID Number :</li>
          <li>{values.idNumber}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>ID Expiry date :</li>
          <li>{idExpiredDate}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>ID Scan :</li>
          <li>{values.idscan.name}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Residential address :</li>
          <li>{values.residentialAddress}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Digital address :</li>
          <li>{values.digitalAddress}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Employment status :</li>
          <li>{values.employmentStatus}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Employment name :</li>
          <li>{values.employerName}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Employment job title :</li>
          <li>{values.employmentJobTitle}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Annual income :</li>
          <li>{values.annualIncome}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Total assets :</li>
          <li>{values.totalAssets}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Source of funds :</li>
          <li>{values.sourceOfFunds}</li>
        </ul>
      </div>
      {/* <div className="form-item width_1-2">
        <ul className="view">
          <li>Bank name :</li>
          <li>{values.bankBranchName}</li>
        </ul>
      </div> */}
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Bank name :</li>
          <li>{values.bankName}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Bank account name :</li>
          <li>{values.bankAccountNumber}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Next of kin full name :</li>
          <li>{values.nextOfKinFullName}</li>
        </ul>
      </div>
      <div className="form-item width_1-2">
        <ul className="view">
          <li>Next of kin contact number :</li>
          <li>{values.nextOfKinContactNumber}</li>
        </ul>
      </div>
    </div>
  );
};

export default Step3;
