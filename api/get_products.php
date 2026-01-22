<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT p.product_id, p.variety, p.grade, SUM(si.qty_kg) as total_quantity, p.unit_price
        FROM products p
        LEFT JOIN sales_items si ON p.product_id = si.product_id
        GROUP BY p.product_id
        ORDER BY total_quantity DESC
        LIMIT 5";

$result = $conn->query($sql);
$products = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $products[] = [
            'id' => $row['product_id'],
            'name' => $row['variety'],
            'type' => $row['grade'],
            'quantity' => $row['total_quantity'] . ' kg',
            'price' => '₱' . number_format($row['unit_price'], 2)
        ];
    }
}
echo json_encode($products);
$conn->close();
?>
