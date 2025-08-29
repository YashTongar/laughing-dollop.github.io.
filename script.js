
// 1. Search Functionality

const searchInput = document.querySelector('.search-input');
const searchButton = document.querySelector('.search-icon');
const allBoxes = document.querySelectorAll('.box');

searchButton.addEventListener('click', () => {
  const query = searchInput.value.toLowerCase();
  let matchFound = false;

  allBoxes.forEach(box => {
    const heading = box.querySelector('h2').innerText.toLowerCase();
    if (heading.includes(query)) {
      box.style.display = 'block';
      matchFound = true;
    } else {
      box.style.display = 'none';
    }
  });

  if (!matchFound) {
    alert("No results found for '" + query + "'");
  }
});


// 2. Add to Cart Counter

let cartCount = 0;
const cartIcon = document.querySelector('.nav-cart');
const cartCountDisplay = document.createElement('span');

cartCountDisplay.style.marginLeft = '6px';
cartCountDisplay.style.fontWeight = 'bold';
cartCountDisplay.style.color = '#febd69';
cartIcon.appendChild(cartCountDisplay);

const seeMoreLinks = document.querySelectorAll('.box-content p');

seeMoreLinks.forEach(link => {
  link.style.cursor = 'pointer';

  link.addEventListener('click', () => {
    cartCount++;
    cartCountDisplay.textContent = `(${cartCount})`;
    alert("Item added to cart!");
  });
});


// 3. Back to Top Button Scroll

const backToTopBtn = document.querySelector('.foot-panel1');
backToTopBtn.style.cursor = 'pointer';

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

