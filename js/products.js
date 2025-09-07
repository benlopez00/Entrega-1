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

async function loadProductDetail() {
	const productDetailContainer = document.getElementById("product-detail");
	if (!productDetailContainer) return;

	const params = new URLSearchParams(window.location.search);
	const productId = parseInt(params.get("id"), 10);

	if (!productId) {
		productDetailContainer.innerHTML = "<p>Producto no encontrado.</p>";
		return;
	}

	const products = await fetchProducts();
	if (products) {
		const product = products.find((p) => p.id === productId);

		if (product) {
			document.title = `${product.name} - Muebles & Co.`;

			let specsHtml = "<ul>";
			for (const key in product.specs) {
				specsHtml += `<li><strong>${key}:</strong> ${product.specs[key]}</li>`;
			}
			specsHtml += "</ul>";

			productDetailContainer.innerHTML = `
                <div class="product-detail-image">
                    <img src="img/${product.image.split("/").pop()}" alt="${
				product.name
			}">
                </div>
                <div class="product-detail-info">
                    <h1>${product.name}</h1>
                    <p class="price">$${product.price.toLocaleString()}</p>
                    <p class="description">${product.description}</p>
                    <button class="btn" id="add-to-cart">Add to Cart</button>
                    <div class="product-specs">
                        <h3>Especificaciones</h3>
                        ${specsHtml}
                    </div>
                </div>
            `;

			// Add placeholder functionality to the cart button
			document
				.getElementById("add-to-cart")
				.addEventListener("click", () => {
					alert(
						`'${product.name}' fue agregado al carrito (funcionalidad de demostración).`
					);
				});
		} else {
			productDetailContainer.innerHTML = "<p>Producto no encontrado.</p>";
		}
	} else {
		productDetailContainer.innerHTML =
			"<p>No se pudo cargar la información del producto.</p>";
	}
}
