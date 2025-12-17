var sidenav=document.getElementById("sidenav")
var menuicon=document.getElementById("menuicon")

menuicon.addEventListener("click",function()
{
    sidenav.style.right=0
})

var close=document.getElementById("close-menu")

close.addEventListener("click",function()
{
  sidenav.style.right="-50%"
})

var productContainer=document.getElementById("product-container")
var search=document.getElementById("Search")
var productlist=productContainer.querySelectorAll("div")

search.addEventListener("keyup",function(){
  var enteredvalue=event.target.value.toUpperCase()

  for(count=0;count<productlist.length;count=count+1)
  {

    var productname=productlist[count].querySelector("h4").textContent

  if(productname.toUpperCase().indexOf(enteredvalue)<0)
  {
    productlist[count].style.display="none"
  }
  else{
    productlist[count].style.display="block"
  }
}
})