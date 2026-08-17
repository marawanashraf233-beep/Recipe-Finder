const categBtn = document.querySelectorAll(".botoomselect")


categBtn.forEach((li) => {
    li.addEventListener("click", (e) => {
        console.log(e.target.textContent);
        fetchData(e.target.textContent)

    })
})



async function fetchData(quary) {
    const req = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=" + quary)
    const data = await req.json()
    console.log(data);
    display(data.data.recipes)
}

function display(recipes) {
    let cartona = ""
    recipes.forEach((recipes) => {
        cartona += `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100">
                        <img class="img-fluid object-fit-cover" style="height:350px"  src= ${recipes.image_url}  alt="">
                        <span>${recipes.publisher}</span>
                        <h2>${recipes.title}</h2>
                    </div>
                </div>
        `
    })
    document.getElementById("row").innerHTML = cartona;




    const cards = document.querySelectorAll(".card")
    cards.forEach((card) => {
        card.addEventListener("click", () => {
        })
    })

}



fetchData("pizza")




