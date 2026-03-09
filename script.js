const checkoutButton = document.getElementById("checkout")
const cardItems = document.querySelectorAll(".card")
cardItems.forEach((card) => {
    const quantityEl = card.querySelector(".quantity")
    const decreaseBtn = card.querySelector(".decrease")
    const increaseBtn = card.querySelector(".increase")
    const addBtn = card.querySelector(".add-to-cart")
    const priceEl = card.querySelector("#cost")

decreaseBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityEl.textContent.split(": ")[1])
    if (quantity > 0) {
        quantity--
        quantityEl.textContent = `quantity: ${quantity}`
    }
     
})
    

increaseBtn.addEventListener("click",() => {
    let quantity = parseInt(quantityEl.textContent.split(": ")[1])
    quantity++
    quantityEl.textContent = `quantity: ${quantity}`
})

addBtn.addEventListener("click", ()=>{
    const itemName = quantityEl.textContent
    const quantityItem = parseInt(itemName.split(": ")[1])

    if(quantityItem > 0 ) {
        alert("item added to cart")
    }
    else{
        alert("please select quantity > 0")
    }
})
    
})

checkoutButton.addEventListener("click",() => {
    let totalQuantity = 0
    let totalPrice = 0
    cardItems.forEach(card => {
        const priceText = card.querySelector("#cost").textContent;
        const price = parseFloat(priceText.split("$")[1]);
        const quantityText = card.querySelector(".quantity").textContent;
        const quantity = parseInt(quantityText.split(": ")[1])

        totalQuantity += quantity
        totalPrice += price * quantity
    })

    localStorage.setItem("totalQuantity", totalQuantity)
    localStorage.setItem("totalPrice", totalPrice.toFixed(2))
   
    window.location.href = "checkout.html"
   console.log("clicked");  
})
