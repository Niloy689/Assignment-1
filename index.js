const loadAllProducts = () => {
    fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) => displayProducts(data));
};

const displayProducts = (products) => {
    const productContainer = document.getElementById("product-container");
    productContainer.innerHTML = "";

    for (let product of products) {
        const card = document.createElement("div");
        // {
        // "id": 2,
        // "title": "Mens Casual Premium Slim Fit T-Shirts ",
        // "price": 22.3,
        // "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
        // "category": "men's clothing",
        // "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
        // "rating": {
        // "rate": 4.1,
        // "count": 259
        // }

        card.innerHTML = `
            <div class="bg-white rounded-xl p-4 shadow">
                <img src="${product.image}" 
                     class="w-full h-60 object-contain mb-3">

                <div class="flex justify-between items-center mb-2">
                    <span class="bg-blue-100 text-blue-600 px-3 py-1 text-xs rounded-full">
                        ${product.category}
                    </span>

                    <span class="text-yellow-500 text-sm">
                        ⭐ ${product.rating.rate}
                    </span>
                </div>

                <p class="font-semibold text-lg mb-2">
                    ${product.title.slice(0, 10)}...
                </p>
                <div class="flex justify-between items-center mb-3">
                    <span class="font-bold text-blue-600">
                        $${product.price}
                    </span>
                </div>
                <div class="flex gap-2">
                    <button class="btn btn-sm btn-outline w-1/2">
                        Details
                    </button>
                    <button class="btn btn-sm btn-primary w-1/2">
                        Add
                    </button>
                </div>
            </div>
        `;

        productContainer.append(card);
    }
};
const loadCategories = () => {
    fetch("https://fakestoreapi.com/products/categories")
        .then((res) => res.json())
        .then((data) => displayCategories(data));
};

const displayCategories = (categories) => {
    const categoryContainer = document.getElementById("category-container");
    categoryContainer.innerHTML = "";

    const allBtn = document.createElement("div");
    allBtn.innerHTML = `
        <button onclick="categoryClick(this, 'all')" 
                class="category-btn px-5 py-2 border border-gray-300 rounded-full">
            All
        </button>
    `;
    categoryContainer.append(allBtn);

    for (let category of categories) {
        const btnDiv = document.createElement("div");

        btnDiv.innerHTML = `
            <button onclick="categoryClick(this, '${category}')" 
                    class="category-btn px-5 py-2 border border-gray-300 rounded-full">
                ${category}
            </button>
        `;

        categoryContainer.append(btnDiv);
    }
};

function categoryClick(clickedBtn, category) {

    const buttons = document.querySelectorAll(".category-btn");
    buttons.forEach(btn => {
        btn.classList.remove("bg-blue-600", "text-white");
        btn.classList.add("border", "border-gray-300");
    });

    clickedBtn.classList.remove("border", "border-gray-300");
    clickedBtn.classList.add("bg-blue-600", "text-white");

    if (category === "all") {
        loadAllProducts();
    } else {
        loadCategoryProducts(category);
    }
}

const loadCategoryProducts = (category) => {

    const encodedCategory = encodeURIComponent(category)
    fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`)
        .then((res) => res.json())
        .then((data) => displayProducts(data));
};
loadCategories();
loadAllProducts();