export const base64ToFile = async (
  base64DataUrl: string,
  fileName: string,
): Promise<File> => {
  // Extract the mime type and the base64 string part
  const arr = base64DataUrl.split(",");
  if (arr.length < 2) {
    throw new Error("Invalid base64 data URL");
  }
  const mimeMatch = arr[0].match(/:(.*?);/);
  if (!mimeMatch) {
    throw new Error("Could not determine mime type");
  }
  const mime = mimeMatch[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  // Create a Blob and then a File object
  const blob = new Blob([u8arr], { type: mime });
  return new File([blob], fileName, { type: mime });
};
