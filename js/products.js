document.addEventListener("DOMContentLoaded", () => {
	const path = window.location.pathname;

	if (path.includes("catalog.html")) {
		loadProducts();
	} else if (path.includes("product.html")) {
		loadProductDetail();
	}
});

async function fetchProducts() {
	try {
		const response = await fetch("data/productos.json");
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}
		return await response.json();
	} catch (error) {
		console.error("Could not fetch products:", error);
	}
}

async function loadProducts() {
	const productGrid = document.getElementById("product-grid");
	if (!productGrid) return;

	const products = await fetchProducts();
	if (products) {
		productGrid.innerHTML = ""; // borrar contenido
		products.forEach((product) => {
			const productCard = `
                <a href="product.html?id=${product.id}" class="product-card">
                    <div class="product-card-image">
                        <img src="img/${product.image.split("/").pop()}" alt="${
				product.name
			}">
                    </div>
                    <div class="product-card-info">
                        <h3>${product.name}</h3>
                        <p class="price">$${product.price.toLocaleString()}</p>
                    </div>
                </a>
            `;
			productGrid.innerHTML += productCard;
		});
	} else {
		productGrid.innerHTML = "<p>No se pudieron cargar los productos.</p>";
	}
}
