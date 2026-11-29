// let bag;
let bagobjects;
onload();

function onload()
{
  let bagstr=localStorage.getItem("bag");
  bag=bagstr? JSON.parse(bagstr):[];
  displaybagcount();

    if( bag.length==0)
    {
      let bagpage=document.querySelector(".bag-page");
      bagpage.innerHTML=`<div class="empty-bag"> Your bag is empty :(</div>`;
    }

  getitems();
  displaybagItems();
  pricesummary();
}

function addtobag(itemID)
{
  bag.push(itemID);
  localStorage.setItem("bag",JSON.stringify(bag));
  displaybagcount();
  
}

function displaybagcount()
{
  let bagstr=localStorage.getItem("bag");
  bag=bagstr? JSON.parse(bagstr):[];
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

function getitems()
{
  bagobjects=bag.map((itemid)=>{
    for(i=0;i<items.length;i++)
    {
      if(itemid==items[i].id)
      {
        return items[i];
      }
    }
  })
}

function displaybagItems()
{
  let bagitems=document.querySelector(".bag-items-container");
  let html=``;

  bagobjects.forEach((bagitem)=>{
    html+=gethtml(bagitem);
  })

  bagitems.innerHTML=html;

}

function gethtml(item)
{
  return `<div class="bag-item-container">

            <div class="item-left-part">
              <img class="bag-item-img" src="${item.image}">
            </div>

            <div class="item-right-part">
              <div class="company">${item.brand}</div>

              <div class="item-name">${item.productName}</div>

              <div class="price-container">
                <span class="current-price">Rs ${item.cPrice}</span>
                <span class="original-price">Rs ${item.dPrice}</span>
                <span class="discount-percentage">(${item.discount}% OFF)</span>
              </div>

              <div class="return-period">
                <span class="return-period-days">${item.returnperiod}</span> return available
              </div>

              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.deliverby}</span>
              </div>

            </div>

            <div class="remove-from-cart" onclick="removefrombag(${item.id})">X</div>

          </div>`
}

function removefrombag(itemid)
{
  bag=bag.filter((bagid)=> bagid!=itemid);
  localStorage.setItem("bag", JSON.stringify(bag));

  if( bag.length==0)
  {
    let bagpage=document.querySelector(".bag-page");
    bagpage.innerHTML=`<div class="empty-bag"> Your bag is empty :(</div>`;
  }
  displaybagcount();
  getitems();
  displaybagItems();
  pricesummary();
}

function pricesummary()
{
  let sumhtml=document.querySelector(".bag-summary");
  let totalprice=0;
  let totaldiscount=0;
  let totalamount=0;

  bagobjects.forEach((items)=>{
    totalprice+=items.cPrice;
    totaldiscount+=items.dPrice-items.cPrice;
    totalamount+=items.cPrice+99;
  });

  sumhtml.innerHTML=`<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${bag.length} Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalprice}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs${totaldiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs 99</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs${totalamount}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni" onclick="placeOrder()">PLACE ORDER</div>
          </button>
        </div>`;
}

function placeOrder()
{
  page=document.querySelector(".bag-page");
  localStorage.setItem("bag", JSON.stringify([]));
  page.innerHTML=`<div class="order-placed">
                    <div class="order-placed-text">Order Placed Successfully! :)</div>
                  </div>`;
  displaybagcount();
}
