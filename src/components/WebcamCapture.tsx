import { useRef, useCallback } from "react";
import Webcam from "react-webcam";
//import imageCompression from "browser-image-compression";

interface WebcamCaptureProps {
  onCapture: (imageSrc: any) => void;
}

const videoConstraints = {
  width: 1280,
  height: 720,
  facingMode: "user",
};

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onCapture }) => {
  const webcamRef = useRef<any>(null);

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    //console.log(imageSrc);
    if (!imageSrc) return;
    // 1. Convert data URI to a Blob/File object
    /* const response = await fetch(imageSrc);
    const blob = await response.blob();
    const imageFile = new File([blob], "selfie.jpeg", { type: "image/jpeg" }); */
    // 2. Define compression options
    /* const options = {
      maxSizeMB: 0.5, // Target size in MB (e.g., 0.5MB or 500KB)
      maxWidthOrHeight: 800, // Max width/height
      useWebWorker: true, // Use web workers for performance
      fileType: "image/jpeg",
    }; */

    try {
      // 3. Compress the image
      /* const compressedFile = await imageCompression(imageFile, options);
      console.log(`original size: ${imageFile.size / 1024 / 1024} MB`);
      console.log(`compressed size: ${compressedFile.size / 1024 / 1024} MB`); */
      // 4. Convert compressed file back to a data URI for display or upload
      /* const compressedSrc = URL.createObjectURL(compressedFile);
      console.log(compressedSrc); */
      /* Transform base 64 to file */
      /* if (imageSrc) {
        try {
          const file = await base64ToFile(imageSrc, "user-selfie.png");
          // Now 'file' is a File object ready for FormData submission
          const formData = new FormData();
          formData.append("image", file);
          // Send formData to your backend
          console.log("Submitting file:", file);
          } catch (error) {
            console.error("Error converting base64 to file:", error);
            }
            } */
      onCapture(imageSrc);
    } catch (error) {
      console.error(error);
    }
  }, [webcamRef, onCapture]);

  return (
    <div className="webcam-viewer">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
      />
      <button className="webcam-viewer-capture" onClick={capture}>
        Capture Selfie
      </button>
    </div>
  );
};

export default WebcamCapture;
