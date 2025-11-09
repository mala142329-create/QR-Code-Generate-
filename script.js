document.addEventListener("DOMContentLoaded", () => {
  const qrText = document.getElementById("qr-text");
  const generateBtn = document.getElementById("generate-btn");
  const downloadBtn = document.getElementById("download-btn");
  const qrcodeDiv = document.getElementById("qrcode");
  let qrcodeInstance = null;

  function generateQRCode(text) {
  
    qrcodeDiv.innerHTML = "";

  
    qrcodeInstance = new QRCode(qrcodeDiv, {
      text: text,
      width: 220,
      height: 220,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });

   
    setTimeout(() => {
      const canvas = qrcodeDiv.querySelector("canvas");
      const img = qrcodeDiv.querySelector("img");
      if (canvas || img) {
        downloadBtn.style.display = "block";
      } else {
        downloadBtn.style.display = "none";
      }
    }, 100);
  }

  generateBtn.addEventListener("click", () => {
    const text = qrText.value.trim();
    if (!text) {
      alert("Please enter some text or URL");
      return;
    }
    generateQRCode(text);
  });

  
  qrText.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      generateBtn.click();
    }
  });

  downloadBtn.addEventListener("click", () => {
    const canvas = qrcodeDiv.querySelector("canvas");
    const img = qrcodeDiv.querySelector("img");

    let dataURL = null;
    if (canvas) {
      try {
        dataURL = canvas.toDataURL("image/png");
      } catch (err) {
        console.error("Unable to read canvas:", err);
      }
    } else if (img && img.src) {
      dataURL = img.src;
    }

    if (!dataURL) {
      alert("Couldn't find QR image to download. Try generating again.");
      return;
    }

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "qrcode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});
