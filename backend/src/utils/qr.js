import QRCode from "qrcode";

/**
 * توليد رمز QR حقيقي قابل للمسح (Data URL — PNG base64)
 */
export const generateQrDataUrl = async (text) => {
  return await QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 320,
    color: { dark: "#454746", light: "#ffffff" },
  });
};
