let lightBox = document.querySelector(".lightBox");
let imageContainer = document.querySelector(".imageGridContainer");
let loader = document.querySelector(".loader");
let page = 1;
let isLoading = false;
let allImages = []
let currentImageIndex = 0
async function fetchImage(page) {
  try {
    const data = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=12`,
    );
    if(!data.ok) throw new Error(`API error: ${data.status}`)
    return await data.json();
  } catch (error) {
    throw new Error("Cannot load images");
  }
}
function renderImage(images) {
  images.forEach((image) => {
    let imageElement = document.createElement("img");
    imageElement.src = image.download_url;
    imageElement.alt = "image not loaded";
    imageElement.id = image.id
    imageElement.classList.add("fade-in")

    imageContainer.appendChild(imageElement);
  });
}

async function getImage(page) {
  if (isLoading) return;
  isLoading = true;
  try {
    const images = await fetchImage(page);
    allImages = [...allImages,...images]
    renderImage(images);
  } catch (error) {
    console.error("unable to fetch image or internet problem", error);
  } finally {
    isLoading = false;
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      getImage(page++);
      console.log("loading");
    }
  });
}, {});

imageContainer.addEventListener("click",(e)=>{
  if(e.target.tagName !== "IMG") return;
    console.log(e.target);
    showLightBox(e.target.id)

})

function closeLightbox() {
    lightBox.style.display = "none"
    
}
function updateLightboxImage() {
  const lightboxImage = document.querySelector(".lightBox > img");
  if (!lightboxImage || allImages.length === 0) return;
  lightboxImage.src = allImages[currentImageIndex].download_url;
}

function prevImage() {
  if (allImages.length === 0) return;
  currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
  updateLightboxImage();
}

function nextImage() {
  if (allImages.length === 0) return;
  currentImageIndex = (currentImageIndex + 1) % allImages.length;
  updateLightboxImage();
}



document.addEventListener("keydown", (e) => {
  if(e.key === "ArrowRight") nextImage()
  if(e.key === "ArrowLeft") prevImage()
    if(e.key === "Escape") closeLightbox()
})



function showLightBox(id=0) {
  if (allImages.length === 0) return;
  const selectedIndex = allImages.findIndex((image) => image.id === String(id));
  currentImageIndex = selectedIndex !== -1 ? selectedIndex : 0;
  lightBox.style.display = "block"
  updateLightboxImage()
}



observer.observe(loader);

  document.querySelector(".closeBtn").addEventListener("click",closeLightbox)
  document.querySelector(".leftBtn").addEventListener("click", prevImage)
  document.querySelector(".rightBtn").addEventListener("click", nextImage)
