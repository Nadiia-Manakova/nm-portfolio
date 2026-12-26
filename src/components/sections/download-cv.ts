export function downloadCv() {
  const link = document.createElement("a");
  link.href = "/cv.pdf";
  link.download = "Nadiia-Manakova-CV.pdf";
  link.click();
}
