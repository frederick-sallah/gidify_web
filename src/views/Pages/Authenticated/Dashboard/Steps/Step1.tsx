import React, { useEffect, useState } from "react";
import { Field, ErrorMessage, useFormikContext } from "formik";
import "react-phone-number-input/style.css";
import ReactFlagsSelect from "react-flags-select";
import countryList from "react-select-country-list";
import { getCountryCodeFromIP } from "../../../../../utils/geolocation";
import type { StepProps } from "../../../../../types/types";
//import { TextField } from "@mui/material";
//import dayjs from "dayjs";
import WebcamCapture from "../../../../../components/WebcamCapture";
import CustomDialog from "../../../../../components/CustomDialog";
import CameraIcon from "../../../../../components/Icons/Camera";
import FileInput from "../../../../../components/FIleInput";
//import FormikPhoneInput from "../../../../../components/FormikPhoneInput";
import { DatePickerField } from "../../../../../components/FormikDatePicker";
import UserIcon from "../../../../../components/Icons/User";

const Step1: React.FC<StepProps> = () => {
  //const { values }: any = useFormikContext();
  const { setFieldValue } = useFormikContext();
  //const [phoneNumber, setPhoneNumber] = useState("");
  //const [emergencyPhoneNumber, setEmergencyPhoneNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<any>("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selfieImage, setSelfieImage] = useState<any | null>(null);
  //const [isLoading, setIsLoading] = useState(true);

  /* Get country */
  useEffect(() => {
    const fetchUserCountry = async () => {
      //setIsLoading(true);
      const countryCode = await getCountryCodeFromIP();
      if (countryCode) {
        setSelectedCountry(countryCode);
        const countryName = countryList().getLabel(countryCode);
        setFieldValue("nationality", countryName + "(" + countryCode + ")");
      }
      //setIsLoading(false);
    };

    fetchUserCountry();
  }, []);

  const selectCountry = (code: any) => {
    setSelectedCountry(code);
    const countryName = countryList().getLabel(code);
    setFieldValue("nationality", countryName + "(" + code + ")");
  };

  /* const selectPhoneNumber = (number: any) => {
    setPhoneNumber(number);
    setFieldValue("phoneNumber", number || "");
  }; */

  /* const selectEmergencyPhoneNumber = (number: any) => {
    setEmergencyPhoneNumber(number);
    setFieldValue("emergencyContactNumber", number);
  }; */

  const handleCapture = (imageSrc: any) => {
    setSelfieImage(imageSrc);
    setFieldValue("selfie", imageSrc);
    setIsPopupOpen(false);
  };

  const handleOpenWebcamModal = () => {
    setIsPopupOpen(true);
  };

  const handleCloseWebcamModal = () => {
    setIsPopupOpen(false);
  };

  /* const handleBirthDatepicker = (newValue: any) => {
    //console.log(newValue.format("DD/MM/YYYY"));
    setFieldValue("dateOfBirth", newValue.format("DD/MM/YYYY"));
  }; */

  /* const handleIdExpiredDatepicker = (newValue: any) => {
    setFieldValue("idExpiryDate", newValue.format("DD/MM/YYYY"));
  }; */

  return (
    <div className="form-wrapper">
      <div className="form-item width_1">
        <label id="demo-radio-buttons-group-label">
          Gender
          <span>*</span>
        </label>
        <div className="radio-group">
          <div className="radio-group-item">
            <Field type="radio" name="gender" value="male" />
            <span>Male</span>
          </div>
          <div className="radio-group-item">
            <Field type="radio" name="gender" value="female" />
            <span>Female</span>
          </div>
        </div>
        <ErrorMessage className="error" name="gender" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label id="dateOfBirth">
          Date of birth
          <span>*</span>
        </label>
        <DatePickerField name="dateOfBirth" disableFuture />
      </div>
      <div className="form-item width_1-2">
        <label>
          Nationality
          <span>*</span>
        </label>
        <ReactFlagsSelect
          className="menu-flags"
          selected={selectedCountry}
          onSelect={(code) => selectCountry(code)}
          searchable
          id="nationality"
        />
        <ErrorMessage className="error" name="nationality" component="span" />
      </div>
      {/* <div className="form-item width_1-2">
        <label>
          Phone number
          <span>*</span>
        </label>
        <FormikPhoneInput label="Phone Number" name="phoneNumber" />
      </div> */}
      <div className="form-item width_1-2">
        <label htmlFor="idType">
          ID Type
          <span>*</span>
        </label>
        <div className="select-wrapper">
          <Field id="dType" as="select" name="idType">
            <option value="default">Select an id type</option>
            <option value="ID Card">ID Card</option>
            <option value="Passport Card">Passport Card</option>
          </Field>
        </div>
        <ErrorMessage className="error" name="idType" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="lastName">
          Id number
          <span>*</span>
        </label>
        <Field id="lastName" name="idNumber" type="text" />
        <ErrorMessage className="error" name="idNumber" component="span" />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="idExpiredDate">
          ID expiry date
          <span>*</span>
        </label>
        <DatePickerField name="idExpiryDate" disablePast />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="residentialAddress">
          Residential Address
          <span>*</span>
        </label>
        <Field id="residentialAddress" name="residentialAddress" type="text" />
        <ErrorMessage
          className="error"
          name="residentialAddress"
          component="span"
        />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="digitalAddress">
          Digital Address
          <span>*</span>
        </label>
        <Field id="digitalAddress" name="digitalAddress" type="text" />
        <ErrorMessage
          className="error"
          name="digitalAddress"
          component="span"
        />
      </div>
      {/* <div className="form-item width_1-2">
        <label htmlFor="emergencyContactName">
          Emergency contact name
          <span>*</span>
        </label>
        <Field name="emergencyContactName" type="text" />
        <ErrorMessage
          className="error"
          name="emergencyContactName"
          component="span"
        />
      </div>
      <div className="form-item width_1-2">
        <label htmlFor="emergencyContactNumber">
          Emergency contact number
          <span>*</span>
        </label>
        <PhoneInput
          placeholder="Enter phone number"
          value={emergencyPhoneNumber}
          onChange={selectEmergencyPhoneNumber}
        />
        <ErrorMessage
          className="error"
          name="emergencyContactNumber"
          component="span"
        />
      </div> */}
      <div className="form-item width_1">
        <div className="id-wrapper">
          <div className="id-wrapper-item">
            <label htmlFor="id-scan">
              ID scan file
              <span>*</span>
            </label>
            <FileInput
              label="Upload File"
              name="idscan"
              id="id-scan"
              accept=".jpg, .png, image/jpeg, image/png, .pdf"
            />
          </div>
          <div className="id-wrapper-item">
            <label htmlFor="user-selfie">
              User selfie image
              <span>*</span>
            </label>
            <CustomDialog
              isOpen={isPopupOpen}
              onClose={() => handleCloseWebcamModal()}
              title="Webcam capture"
              className="webcamModal"
            >
              <WebcamCapture onCapture={handleCapture} />
            </CustomDialog>
            <div className="selfie-viewer">
              <button
                type="button"
                className="selfie-viewer-button"
                onClick={() => handleOpenWebcamModal()}
              >
                <CameraIcon width={16} height={16} color="#000" />
              </button>
              {selfieImage ? (
                <img src={selfieImage} alt="selfie" />
              ) : (
                <UserIcon width={50} height={50} color="#000" />
              )}
            </div>
            <ErrorMessage
              className="error"
              name="userSelfieImage"
              component="span"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1;
