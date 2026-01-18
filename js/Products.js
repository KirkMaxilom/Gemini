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

export const topProducts = [
    new Product('Jasmine', 'Rice Type', '150kg', '₱8,500', '🌾', 'background: linear-gradient(135deg, #A855F7 0%, #9333EA 100%); color: white;', null),
    new Product('Credits', 'Payment', null, '₱8,500', '💳', 'background: linear-gradient(135deg, #FB923C 0%, #F97316 100%); color: white;', 'Pending')
];
