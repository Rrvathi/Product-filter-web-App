const products = [
    {
        name: "iPhone",
        category: "mobile",
        price: 70000,
        image: "https://tse3.mm.bing.net/th/id/OIP.siq0WAKY_9iypquLGYqdUQHaHa?pid=Api&P=0&h=220"
    },
    {
        name: "Samsung Galaxy",
        category: "mobile",
        price: 60000,
        image: "https://image-us.samsung.com/us/smartphones/galaxy-s24/all-gallery/01_E3_TitaniumBlack_Lockup_1600x1200.jpg?$product-details-jpg$?$product-details-thumbnail-jpg$"
    },
    {
        name: "Dell Laptop",
        category: "laptop",
        price: 80000,
        image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell/dell-15-intel-3530/media-gallery/laptop-dell-dc15250nt-sl-metal-fpr-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=804&wid=1254&qlt=100,1&resMode=sharp2&size=1254,804&chrss=full"
    },
    {
        name: "HP Laptop",
        category: "laptop",
        price: 75000,
        image: "https://m.media-amazon.com/images/I/81koa5VFokL.jpg"
    },
    {
        name: "Headphones",
        category: "accessory",
        price: 3000,
        image: "https://tse4.mm.bing.net/th/id/OIP.WMK4oo7jLmuIpyQjdKIyywHaGU?pid=Api&P=0&h=220"
    },
    {
        name: "Smart Watch",
        category: "accessory",
        price: 5000,
        image: "https://sp.yimg.com/ib/th?id=OPHS.IHmcZl8z9o2YBw474C474&o=5&pid=21.1&w=160&h=105"
    }
];

const productList = document.getElementById("productList");

// Display products
function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(product => {
        productList.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
      </div>
    `;
    });
}

// Filter products
function filterProducts(category) {
    if (category === "all") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(
            product => product.category === category
        );
        displayProducts(filteredProducts);
    }
}

// Initial display
displayProducts(products);
