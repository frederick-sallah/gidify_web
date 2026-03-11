import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import CloseIcon from "./Icons/Close";

interface ModalProps {
  isOpen: boolean;
  title: string;
  className?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const CustomDialog: React.FC<ModalProps> = ({
  title,
  className,
  isOpen,
  onClose,
  children,
}: ModalProps) => {
  return (
    <Dialog
      className={className}
      open={isOpen}
      aria-labelledby="dialog-title"
      aria-describedby="dialog-description"
    >
      <DialogTitle id="dialog-title">
        <span>{title}</span>
        <button onClick={onClose}>
          <CloseIcon width={20} height={20} color="#000" />
        </button>
      </DialogTitle>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};

export default CustomDialog;
