import React, {
  type InputHTMLAttributes,
  type ChangeEvent,
  useState,
} from "react";
import { useField, type FieldHookConfig } from "formik";
import UploadIcon from "./Icons/Upload";
import { useFormikContext } from "formik";

type FileInputProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement> &
  FieldHookConfig<string>;

const FileInput: React.FC<FileInputProps> = ({ label, ...props }) => {
  const { values }: any = useFormikContext();
  const [field, meta, helpers] = useField(props.name);
  const [fileName, setFileName] = useState<any>("");
  const { setValue } = helpers;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    if (files && files.length > 0) {
      // Manually set the file value in Formik's state
      setValue(files[0]);
      //console.log(files[0]);
      setFileName(files[0].name);
    } else {
      setFileName("");
    }
  };

  return (
    <div className="custom-file-input">
      <div className="custom-file-input-label">
        <label htmlFor={props.id || props.name}>
          <UploadIcon width={16} height={16} color="#000" />
          {label}
        </label>
        <span className="file-name">{fileName || values.idscan.name}</span>
      </div>
      <input
        type="file"
        id={props.id || props.name}
        onChange={handleChange}
        // Spread standard input props, but omit value as it's a file input
        {...props}
      />
      <div className="custom-file-input-error">
        {meta.touched && meta.error ? (
          <span className="error">{meta.error}</span>
        ) : null}
      </div>
    </div>
  );
};

export default FileInput;
