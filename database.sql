-- Disable foreign key checks to avoid errors during creation
SET FOREIGN_KEY_CHECKS = 0;

-- 1. Users Table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    phone VARCHAR(20),
    role ENUM('admin', 'cashier', 'inv_staff'),
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Suppliers Table
CREATE TABLE suppliers (
    supplier_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Customers Table
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Products Table
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    variety VARCHAR(100),
    grade VARCHAR(50),
    sku VARCHAR(50),
    unit_weight_kg DECIMAL(10,2),
    unit_price DECIMAL(10,2),
    harvest_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Purchases Table
CREATE TABLE purchases (
    purchases_id INT AUTO_INCREMENT PRIMARY KEY,
    supplier_id INT,
    purchase_date DATE,
    total_amount DECIMAL(10,2),
    status VARCHAR(20),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(supplier_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id)
);

-- 6. Sales Table
CREATE TABLE sales (
    sale_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    customer_id INT,
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2),
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- 7. Sales Items Table
CREATE TABLE sales_items (
    sales_item_id INT AUTO_INCREMENT PRIMARY KEY,
    sale_id INT,
    product_id INT,
    qty_kg DECIMAL(10,2),
    unit_price DECIMAL(10,2),
    line_total DECIMAL(10,2),
    FOREIGN KEY (sale_id) REFERENCES sales(sale_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- 8. Inventory Transactions
CREATE TABLE inventory_transactions (
    inventTrans_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    qty_kg DECIMAL(10,2),
    reference_id INT,
    note TEXT,
    reference_type ENUM('sale', 'purchase', 'return', 'delivery', 'adjust'),
    type ENUM('in', 'out', 'adjust'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- 9. Account Receivable
CREATE TABLE account_receivable (
    ar_id INT AUTO_INCREMENT PRIMARY KEY,
    sale_id INT,
    customer_id INT,
    total_amount DECIMAL(10,2),
    amount_paid DECIMAL(10,2),
    balance DECIMAL(10,2),
    due_date DATE,
    status ENUM('paid', 'unpaid', 'partial', 'overdue'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sale_id) REFERENCES sales(sale_id),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- 10. Account Payable
CREATE TABLE account_payable (
    ap_id INT AUTO_INCREMENT PRIMARY KEY,
    purchase_id INT,
    supplier_id INT,
    total_amount DECIMAL(10,2),
    amount_paid DECIMAL(10,2),
    balance DECIMAL(10,2),
    due_date DATE,
    status ENUM('paid', 'unpaid', 'partial', 'overdue'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (purchase_id) REFERENCES purchases(purchases_id),
    FOREIGN KEY (supplier_id) REFERENCES suppliers(supplier_id)
);

-- 11. Notifications Table
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('info', 'success', 'warning', 'error') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    is_read TINYINT(1) DEFAULT 0,
    is_deleted TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add some dummy data for testing
INSERT INTO `users` (`username`, `password`, `first_name`, `last_name`, `phone`, `role`, `status`) VALUES
('admin', 'adminpass', 'John', 'Doe', '1234567890', 'admin', 'active'),
('cashier', 'cashierpass', 'Jane', 'Smith', '0987654321', 'cashier', 'active'),
('inventory', 'invpass', 'Peter', 'Jones', '1122334455', 'inv_staff', 'active');

INSERT INTO `notifications` (`id`, `type`, `title`, `message`, `is_read`, `is_deleted`, `created_at`) VALUES
(1, 'info', 'SMS sent to Juan Dela Cruz', 'Payment reminder sent successfully', 0, 0, '2024-07-29 10:00:00'),
(2, 'success', 'Sale Recorded', 'Jasmine Rice - 25kg sold for ₱1,250', 0, 0, '2024-07-29 08:00:00'),
(3, 'warning', 'Low Stock Alert', 'Dinorado Rice stock is running low (45kg remaining)', 1, 0, '2024-07-28 14:30:00'),
(4, 'success', 'Payment Received', 'Payment of ₱3,000 received from Maria Santos', 1, 0, '2024-07-27 11:00:00'),
(5, 'info', 'System Update', 'New features added to inventory management', 1, 0, '2024-07-26 09:00:00');


-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;