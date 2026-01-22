<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT 
            p.product_id,
            p.sku,
            p.variety as product_name,
            p.unit_price,
            (SELECT MAX(it.created_at) FROM inventory_transactions it WHERE it.product_id = p.product_id) as last_updated
        FROM products p";

$result = $conn->query($sql);
$inventory_data = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $product_id = $row['product_id'];

        // Calculate stock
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
            $status = 'In Stock';
        } elseif ($stock > 0) {
            $status = 'Low Stock';
        } else {
            $status = 'Out of Stock';
        }

        $total_value = $stock * $row['unit_price'];

        $inventory_data[] = [
            'sku' => $row['sku'],
            'product' => $row['product_name'],
            'stock' => $stock . 'kg',
            'unitPrice' => '₱' . number_format($row['unit_price'], 2),
            'totalValue' => '₱' . number_format($total_value, 2),
            'status' => $status,
            'lastUpdated' => $row['last_updated'] ? date('Y-m-d', strtotime($row['last_updated'])) : 'N/A'
        ];
    }
}

echo json_encode($inventory_data);
$conn->close();
?>
