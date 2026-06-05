let cart = 0;

function addCart() {
  
  cart++;
  
  document.getElementById("cart").innerText = cart;
  
  alert("تمت إضافة المنتج إلى السلة 🛒");
  
}

function goProducts() {
  
  document
    .getElementById("products")
    .scrollIntoView({
      
      behavior: "smooth"
      
    });
  
}

function searchProduct() {
  
  let input = document
    .getElementById("search")
    .value
    .toLowerCase();
  
  let cards =
    document.querySelectorAll(".card");
  
  cards.forEach(card => {
    
    let title =
      card.querySelector("h3")
      .innerText
      .toLowerCase();
    
    if (title.includes(input)) {
      
      card.style.display = "block";
      
    }
    
    else {
      
      card.style.display = "none";
      
    }
    
  });
  
}