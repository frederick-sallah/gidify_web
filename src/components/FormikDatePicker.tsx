// DatePickerField.tsx
import React from "react";
import { useFormikContext } from "formik";
import {
  DatePicker,
  type DatePickerProps,
} from "@mui/x-date-pickers/DatePicker";
import { type TextFieldProps } from "@mui/material/TextField";
import { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

interface FormikDatePickerProps
  extends Omit<DatePickerProps<Dayjs>, "value" | "onChange" | "renderInput"> {
  name: string;
}

export const DatePickerField: React.FC<FormikDatePickerProps> = ({
  name,
  label,
  ...props
}) => {
  const { values, setFieldValue, errors, touched } = useFormikContext<any>();
  const value = values[name] ? dayjs(values[name]) : null;
  const error = touched[name] && Boolean(errors[name]);
  const helperText =
    touched[name] && errors[name] ? String(errors[name]) : undefined;

  const handleDateChange = (date: any) => {
    //setFieldValue(name, date ? date.toDate() : null, true);
    setFieldValue(name, date ? date.toISOString() : null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        {...props}
        label={label}
        value={value}
        format="DD/MM/YYYY"
        onChange={(date) => {
          handleDateChange(date);
        }}
        slotProps={{
          textField: {
            variant: "outlined",
            fullWidth: true,
            name: name,
            error: error,
            helperText: helperText,
          } as TextFieldProps,
        }}
      />
    </LocalizationProvider>
  );
};
