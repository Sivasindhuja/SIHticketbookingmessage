import QRCode from "qrcode";

const figmaLink = "https://cosmic-bring-77871269.figma.site/";

QRCode.toFile("figma-qr.png", figmaLink, {
  color: {
    dark: "#000000",
    light: "#ffffff",
  },
  width: 300,
}, (err) => {
  if (err) throw err;
  console.log("QR Code generated: figma-qr.png");
});