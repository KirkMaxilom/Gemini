<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT 
            s.sale_id,
            p.variety as product_name,
            si.qty_kg,
            si.unit_price,
            si.line_total,
            s.sale_date,
            CONCAT(c.first_name, ' ', c.last_name) as customer_name
        FROM sales_items si
        JOIN sales s ON si.sale_id = s.sale_id
        JOIN products p ON si.product_id = p.product_id
        LEFT JOIN customers c ON s.customer_id = c.customer_id
        ORDER BY s.sale_date DESC";

$result = $conn->query($sql);
$sales_data = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $sales_data[] = [
            'saleId' => 'S' . str_pad($row['sale_id'], 3, '0', STR_PAD_LEFT),
            'product' => $row['product_name'],
            'quantity' => $row['qty_kg'] . 'kg',
            'unitPrice' => '₱' . number_format($row['unit_price'], 2),
            'total' => '₱' . number_format($row['line_total'], 2),
            'date' => date('Y-m-d', strtotime($row['sale_date'])),
            'customer' => $row['customer_name'] ?? 'N/A'
        ];
    }
}

echo json_encode($sales_data);
$conn->close();
?>
