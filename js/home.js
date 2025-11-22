var mealslist = [];
var showbtn = document.getElementById("showbtn")
var searchinput = document.getElementById("searchinput")

getPizza('pizza')

async function getPizza(meal){

   try{

    document.getElementById("load").classList.replace("d-none" , "d-flex")

     var res =await fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`);

    var data =await res.json()

    mealslist = data.recipes;

    console.log(mealslist);

    displayData();

        document.getElementById("load").classList.replace("d-flex" , "d-none")

   }
   catch(error404){

    console.log(error)

   }
}


function displayData(){

    var cartona ="";

    for(var i = 0; i<mealslist.length; i++){

        cartona +=`
              <div class="col-md-3">
                    <div class="card h-100">
                        <img height="250px" src="${mealslist[i].image_url}" alt="${mealslist[i].title}">
                        <div class="card-body">
                            <h4 class="card-title">${mealslist[i].title.split(" "  ).slice(0,2).join(" ")}</h4>
                            <p class="card-text">${mealslist[i].publisher}</p>
                            <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="showdetalis( ${mealslist[i].recipe_id} )" class="btn btn-info w-100"> Details </button>
                        </div>
                    </div>
                </div>
        `
    
    }
document.getElementById("rowData").innerHTML = cartona;


}

async function showdetalis(id){

 
    var response = await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`);

    if(response.ok){
        var data = await response.json();

        console.log(data.recipe);

        document.getElementById("bodyData").innerHTML = `<img src="${data.recipe.image_url}" class="w-100" alt="">
        <h3>${data.recipe.title}</h3>`
    }
}




showbtn.addEventListener("click" , function(){

    getPizza(searchinput.value)

    searchinput.value = ""
});





function toggleSidebar() {
    let sidebar = document.getElementById("sidebar");
    let handle = document.getElementById("handle");

    if (sidebar.style.left === "0px") {
        sidebar.style.left = "-300px";
        handle.classList.remove("active");
    } else {
        sidebar.style.left = "0px";
        handle.classList.add("active");
    }
}


document.getElementById("navSearchBtn").addEventListener("click" , function(){

    getPizza("pizza");

    document.getElementById("rowData").scrollIntoView({behavior: "smooth"});
})




var categoriesImages = [
    { name: "Beef", img: "https://www.themealdb.com/images/category/beef.png" },
    { name: "Chicken", img: "https://www.themealdb.com/images/category/chicken.png" },
    { name: "Dessert", img: "https://www.themealdb.com/images/category/dessert.png" },
    { name: "Vegetarian", img: "https://www.themealdb.com/images/category/vegetarian.png" },
    { name: "Lamb", img: "https://www.themealdb.com/images/category/lamb.png" },
    { name: "Pasta", img: "https://www.themealdb.com/images/category/pasta.png" },
    { name: "Seafood", img: "https://www.themealdb.com/images/category/seafood.png" },
    { name: "Pork", img: "https://www.themealdb.com/images/category/pork.png" }
];

function showCategories() {
    var cartona = "";

    for (var i = 0; i < categoriesImages.length; i++) {
        cartona += `
            <div class="col-md-3 p-2">
                <div class="card text-center h-100">
                    <img src="${categoriesImages[i].img}" class="w-100">
                    <div class="card-body">
                        <h5>${categoriesImages[i].name}</h5>
                    </div>
                </div>
            </div>
        `;
    }

    document.getElementById("rowData").innerHTML = cartona;
}

document.getElementById("categoryBtn").addEventListener("click", function () {
    showCategories();
    document.getElementById("rowData").scrollIntoView({ behavior: "smooth" });
});













