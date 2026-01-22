<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT 
            it.inventTrans_id,
            it.reference_type,
            p.variety as product_name,
            it.qty_kg,
            it.type,
            it.created_at,
            s.total_amount
        FROM inventory_transactions it
        JOIN products p ON it.product_id = p.product_id
        LEFT JOIN sales s ON it.reference_id = s.sale_id AND it.reference_type = 'sale'
        ORDER BY it.created_at DESC";

$result = $conn->query($sql);
$transactions_data = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        
        $amount = 0;
        if ($row['reference_type'] === 'sale' && $row['total_amount']) {
            $amount = $row['total_amount'];
        } else if ($row['reference_type'] === 'purchase') {
            // This is a simplification. We'd need to join purchases table to get the real amount.
            // For now, let's estimate based on product price.
            $price_sql = "SELECT unit_price FROM products WHERE variety = ?";
            $price_stmt = $conn->prepare($price_sql);
            $price_stmt->bind_param("s", $row['product_name']);
            $price_stmt->execute();
            $price_result = $price_stmt->get_result();
            $price_row = $price_result->fetch_assoc();
            $unit_price = $price_row['unit_price'] ?? 0;
            $amount = $row['qty_kg'] * $unit_price;
        }

        $transactions_data[] = [
            'transactionId' => 'T' . str_pad($row['inventTrans_id'], 3, '0', STR_PAD_LEFT),
            'type' => ucfirst($row['reference_type']),
            'product' => $row['product_name'],
            'amount' => '₱' . number_format($amount, 2),
            'paymentMethod' => 'N/A', // This info is not readily available in a simple way
            'dateTime' => date('Y-m-d h:i A', strtotime($row['created_at'])),
            'status' => 'Completed' // Assuming all logged transactions are completed
        ];
    }
}

echo json_encode($transactions_data);
$conn->close();
?>
