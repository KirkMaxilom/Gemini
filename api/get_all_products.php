<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$products_sql = "SELECT product_id, variety, grade, sku, unit_price, unit_weight_kg FROM products";
$products_result = $conn->query($products_sql);

$products_data = [];

if ($products_result && $products_result->num_rows > 0) {
    while ($product_row = $products_result->fetch_assoc()) {
        $product_id = $product_row['product_id'];

        // Calculate stock from inventory_transactions
        $stock_sql = "SELECT 
                        COALESCE(SUM(CASE WHEN type = 'in' THEN qty_kg ELSE 0 END), 0) - 
                        COALESCE(SUM(CASE WHEN type = 'out' THEN qty_kg ELSE 0 END), 0) as stock
                      FROM inventory_transactions 
                      WHERE product_id = ?";
        
        $stock_stmt = $conn->prepare($stock_sql);
        $stock_stmt->bind_param("i", $product_id);
        $stock_stmt->execute();
        $stock_result = $stock_stmt->get_result();
        $stock_row = $stock_result->fetch_assoc();
        $stock = $stock_row['stock'] ?? 0;
        $stock_stmt->close();

        // Determine status
        if ($stock > 50) {
            $status = 'in stock';
        } elseif ($stock > 0) {
            $status = 'low stock';
        } else {
            $status = 'out of stock';
        }

        $products_data[] = [
            'id' => $product_row['product_id'],
            'name' => $product_row['variety'],
            'sku' => $product_row['sku'],
            'description' => 'Premium ' . $product_row['variety'] . ' rice variety.', // Placeholder
            'stock' => $stock,
            'unit' => 'kg', // Assuming 'kg'
            'price' => $product_row['unit_price'],
            'category' => $product_row['grade'],
            'status' => $status
        ];
    }
}

echo json_encode($products_data);

$conn->close();
?>
