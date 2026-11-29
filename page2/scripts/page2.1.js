let bag;
onload();

function onload()
{
  let bagstr=localStorage.getItem("bag");
  bag=bagstr? JSON.parse(bagstr):[];
  display();
  displaybagcount();
}
window.addEventListener("pageshow", onload);

function addtobag(itemID)
{
  bag.push(itemID);
  localStorage.setItem("bag",JSON.stringify(bag));
  displaybagcount();
}

function displaybagcount()
{
  let bagcount=document.querySelector(".cart-count");
  bagcount.innerText=bag.length;


  if (bag.length==0)
  {
    let bagcount=document.querySelector(".cart-count");
    bagcount.classList.add("js-cart-count");
  }

  else
  {
    bagcount.classList.remove("js-cart-count");
  }
}

function display()
{
  let allItem=document.querySelector(".all-items");

  if(!allItem)
  {
    return;
  }

  let hatmal=``;

  items.forEach( (item)=>{
    hatmal+=`
          <div class="item-container">
            <img class="product-image" src="${item.image}" alt="" />

            <div class="rating">${item.rating.star} | ${item.rating.reviews}</div>

            <p class="brand">${item.brand}</p>

            <p class="product-name">
              ${item.productName}
            </p>

            <div class="price">
              <span class="c-price">Rs${item.cPrice}</span>
              <span class="d-price">Rs${item.dPrice}</span> 
              <span class="discount">(${item.discount}% OFF)</span> 
            </div>

            <button class="add-button" onclick="addtobag(${item.id})">Add To Bag</button>
          </div>`
  })
  allItem.innerHTML = hatmal;
}
