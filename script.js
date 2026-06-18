
const createBtn = document.querySelector("#create");

const formDiv = document.querySelector(".form");
const closeBtn  = document.querySelector("#close")
const form = document.querySelector("form");
const productsDiv = document.querySelector(".products");

const productArr=[]
let updateIndex = null;

let ui = () => {
     productsDiv.innerHTML = "";
    productArr.forEach((product,index) => {
        
        productsDiv.innerHTML += `<div class="products_card">
                <div class="img">
                    <img src="${product.image}" alt="">
                </div>
                <div class="text">
                    <h2> ${product.productName}</h2>
                    <p> ${product.description}</p>
                    <p> $${product.price}</p>
                </div>
                <div class="btns">
                    <button onclick="updateproduct('${product.productName}')" id="edit">edit</button>
                    <button onclick="deleteProduct('${index}')" id="delete">delete</button>
                </div>
            </div>`
    })
}


createBtn.addEventListener("click", () => {
    console.log("clicked");
    formDiv.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    formDiv.style.display= "none";
})
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const productName = e.target[0].value;
    const description = e.target[1].value;
    const price = e.target[2].value;
    const image = e.target[3].value;

    if(productName.trim()==="" || description.trim()==="" || price.trim()==="" || image===""){
        alert("please fill all the fields");
        return;
    }
    if(updateIndex !== null){
       productArr[updateIndex] = obj;
       updateIndex = null;
    }
    else{productArr.push(obj);}
    let obj={
        productName,
        description,
        price,
        image
    }


    ui();
    form.reset();
    formDiv.style.display= "none";
})

const updateproduct = (Name) => {
    let product = productArr.find((product) => product.productName === Name);
    let updateIndex = productArr.indexOf((product) => product.productName === Name);
    formDiv.style.display = "flex";
    form[0].value = product.productName;
    form[1].value = product.description;
    form[2].value = product.price;
    form[3].value = product.image;

}

const deleteProduct = (index) => {
    productArr.splice(index,1) ;
    ui();
}