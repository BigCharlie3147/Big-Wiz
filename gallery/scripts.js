const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const images = document.querySelectorAll("main img");

// Show clicked image in lightbox
images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

// Close on X
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close when clicking outside the image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
document.querySelectorAll("div").forEach(div => {
  const img = div.querySelector("img");
  const icon = div.querySelector("ion-icon");

  if (img && icon) {
    icon.style.cursor = "pointer"; // show it's clickable
    icon.addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = img.src;
      link.download = img.src.split("/").pop(); // default filename
      link.click();
    });
  }
});
