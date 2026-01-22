// Products.js
export class Product {
    constructor(name, type, quantity, price, icon, iconStyle, status) {
        this.name = name;
        this.type = type;
        this.quantity = quantity;
        this.price = price;
        this.icon = icon;
        this.iconStyle = iconStyle;
        this.status = status;
    }
    // Product-specific logic can be added here
}


export async function fetchProducts() {
    try {
        const response = await fetch('api/get_products.php');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseText = await response.text();
        try {
            const data = JSON.parse(responseText);
            return data.map(
                p => new Product(p.name, p.type, p.quantity, p.price, '', '', null)
            );
        } catch (err) {
            console.error('Error parsing products JSON:', err);
            console.error('Received non-JSON response for products:', responseText);
            return [];
        }
    } catch (err) {
        console.error('Error fetching products:', err);
        return [];
    }
}
