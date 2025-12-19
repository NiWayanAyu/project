// const slides = document.querySelectorAll(".slides img");
// let slideIndex = 0;
// let intervalid = null;

// // initializeSlider();
// document.addEventListener("DOMContentLoaded", initializeSlider);

// function initializeSlider(){
//     if (slides.length > 0){
//         slides[slideIndex].classList.add("displaySlide");
//         intervalid = setInterval(nextSlide, 5000);
//     }
// }
// function showSlide(index){
    
//     if(index >= slides.length){
//         slideIndex = 0;
//     }
//     else if(index < 0){
//         slideIndex = slides.length - 1;
//     }

//     slides.forEach(slide => {
//         slide.classList.remove("displaySlide");
//     });
//     slides[slideIndex].classList.add("displaySlide")
// }
// function prevSlide(){
//     clearInterval(intervalid)
//     slideIndex--;
//     showSlide(slideIndex);
// }
// function nextSlide(){
//     slideIndex++;
//     showSlide(slideIndex);
// }

// slider
 const swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      576: { slidesPerView: 2 },
      992: { slidesPerView: 4 }
    }
  });

//   dealers
const dealers = {
    bogor: {
      name: "BMW Dealer Bogor",
      address: "Jl. Pajajaran No.123, Bogor",
      phone: "+62 251 555 123",
      hours: "Mon - Sat: 08.00 - 18.00",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.382894902481!2d106.82270317500477!3d-6.595017064462566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c5c9e02d33b7%3A0x4e09755fdfa6b60!2sBMW%20Dealer%20Bogor!5e0!3m2!1sid!2sid!4v1696696977088!5m2!1sid!2sid"
    },
    jakarta: {
      name: "BMW Dealer Jakarta",
      address: "Jl. Sudirman No.45, Jakarta Pusat",
      phone: "+62 21 555 999",
      hours: "Mon - Sun: 09.00 - 20.00",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.299094044543!2d106.82050567499768!3d-6.219980161003112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3d96a2b9eb5%3A0x4a1be98c23b3b73a!2sBMW%20Jakarta!5e0!3m2!1sid!2sid!4v1696700017088!5m2!1sid!2sid"
    },
    bandung: {
      name: "BMW Dealer Bandung",
      address: "Jl. Soekarno-Hatta No.88, Bandung",
      phone: "+62 22 555 678",
      hours: "Mon - Sat: 08.00 - 17.00",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.0396941639237!2d107.62266917499812!3d-6.877296069247019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64dc097a68d%3A0x3c3a83c1fa835d54!2sBMW%20Bandung!5e0!3m2!1sid!2sid!4v1696700039999!5m2!1sid!2sid"
    },
    surabaya: {
      name: "BMW Dealer Surabaya",
      address: "Jl. Ahmad Yani No.120, Surabaya",
      phone: "+62 31 555 777",
      hours: "Mon - Sat: 09.00 - 18.00",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.796635725455!2d112.73428377499903!3d-7.272620471510674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7f93ddfd3e7e3%3A0x2b4b9c43ebc6b2a8!2sBMW%20Surabaya!5e0!3m2!1sid!2sid!4v1696700051234!5m2!1sid!2sid"
    }
  };

  const mapFrame = document.getElementById("mapFrame");
  const dealerInfo = document.getElementById("dealerInfo");
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  function updateDealer(city) {
    const key = city.toLowerCase();
    const d = dealers[key];
    if (!d) return alert("Dealer not found. Try Bogor, Jakarta, Bandung, or Surabaya.");

    mapFrame.src = d.map;
    dealerInfo.innerHTML = `
      <div class="card-body">
        <h5 class="fw-bold" style="font-family: 'Playfair Display', serif;">${d.name}</h5>
        <p class="mb-1"><i class="bi bi-geo-alt-fill text-primary me-2"></i>${d.address}</p>
        <p class="mb-1"><i class="bi bi-telephone-fill text-primary me-2"></i>${d.phone}</p>
        <p class="mb-3"><i class="bi bi-clock-fill text-primary me-2"></i>${d.hours}</p>
        <a href="#" class="btn btn-dark w-100 mb-2">Book Appointment</a>
        <a href="#" class="btn btn-outline-dark w-100">Schedule Test Drive</a>
      </div>`;
  }

  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    updateDealer(searchInput.value.trim());
  });

//   built
  // Harga dasar tiap model
//   const modelPrices = {
//     "Audi R8 V10 Plus": 200000,
//     "BMW i8 Series": 160000,
//     "McLaren 720S Supercar": 310000,
//     "Mercedes-AMG GTR": 180000,
//     "Ferrari SF90": 450000,
//     "Lamborghini Huracán V-10": 260000,
//     "Tesla Model S Plaid": 135000,
//     "Range Rover": 130000
//   };

//   // Ganti gambar sesuai model (bisa disesuaikan)
//     const modelImages = {
//     "Audi R8 V10 Plus": "https://images.ctfassets.net/lym53uuylvg8/38P8pUVw4JbSdIcx3v1BEX/e61e1a144209a6e18836765c9c709ce0/7_Of_The_Best_Audis_Sold_On_Collecting_Cars__21_.jpg?fm=webp&w=1200&q=85",
//     "BMW i8 Series": "https://www.bmw.mn/content/dam/bmw/common/all-models/i-series/i8/2014/design/intro-design-ts-fw-01-XXL.jpg",
//     "McLaren 720S Supercar": "https://mclaren.scene7.com/is/image/mclaren/720S-Coupe_hero:crop-16x9?wid=1920&hei=1080",
//     "Mercedes-AMG GTR": "https://www.stratstone.com/-/media/stratstone/mercedes-benz/amg-models/inline-images/amg-hub/mercedes-amg-gtr-green-720x405px.ashx",
//     "Ferrari SF90": "https://cdn.motor1.com/images/mgl/qkk7zv/s3/novitec-ferrari-sf90-stradale-2022.jpg",
//     "Lamborghini Huracán V-10": "https://robbreport.com/wp-content/uploads/2024/03/huracan-sterrato_a032bd-e1711654074252.jpg",
//     "Tesla Model S Plaid": "https://www.topgear.com/sites/default/files/2023/05/WhatsApp%20Image%202023-05-04%20at%2015.53.19.jpeg",
//     "Range Rover": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
//   };

//   const modelSelect = document.getElementById("modelSelect");
//   const colorChoices = document.querySelectorAll(".color-choice");
//   const packageOptions = document.querySelectorAll(".package-option");
//   const totalPriceDisplay = document.getElementById("totalPrice");
//   const previewImg = document.getElementById("carPreview");
//   const previewTitle = document.getElementById("previewTitle");
//   const previewDesc = document.getElementById("previewDesc");
//   const confirmationMessage = document.getElementById("confirmationMessage");

//   let selectedColor = "Red";

//   function updatePreview() {
//     const model = modelSelect.value;
//     previewImg.src = modelImages[model];
//     previewTitle.textContent = model;
//     previewDesc.textContent = `Color: ${selectedColor}`;
//   }

//   function updateTotal() {
//     const model = modelSelect.value;
//     let total = modelPrices[model];
//     if (document.getElementById("pkg1").checked) total += 7000;
//     if (document.getElementById("pkg2").checked) total += 10000;
//     if (document.getElementById("pkg3").checked) total += 15000;
//     totalPriceDisplay.textContent = `$${total.toLocaleString()}`;
//   }

//   colorChoices.forEach(choice => {
//     choice.addEventListener("click", () => {
//       colorChoices.forEach(c => c.classList.remove("active"));
//       choice.classList.add("active");
//       selectedColor = choice.dataset.color;
//       updatePreview();
//     });
//   });

//   modelSelect.addEventListener("change", () => {
//     updatePreview();
//     updateTotal();
//   });

//   packageOptions.forEach(opt => opt.addEventListener("change", updateTotal));

//   document.getElementById("submitBtn").addEventListener("click", () => {
//     updateTotal();
//     updatePreview();
//     confirmationMessage.classList.remove("d-none");
//     setTimeout(() => confirmationMessage.classList.add("d-none"), 4000);
//   });

//   // Init awal
//   updatePreview();
//   updateTotal();