// classes/ProductManagement.js

export class Product {
    constructor(id, name, sku, description, stock, unit, price, category, status) {
        this.id = id;
        this.name = name;
        this.sku = sku;
        this.description = description;
        this.stock = stock;
        this.unit = unit;
        this.price = price;
        this.category = category;
        this.status = status;
    }
}

export async function fetchProducts() {
    try {
        const response = await fetch('api/get_all_products.php');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const productsData = await response.json();
        return productsData.map(p => new Product(
            p.id,
            p.name,
            p.sku,
            p.description,
            p.stock,
            p.unit,
            p.price,
            p.category,
            p.status
        ));
    } catch (error) {
        console.error("Could not fetch products:", error);
        return []; // Return an empty array on error
    }
}
