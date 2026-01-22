<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT s.sale_id, s.sale_date, c.first_name, c.last_name, u.first_name as user_first_name, u.last_name as user_last_name, s.total_amount 
        FROM sales s
        LEFT JOIN customers c ON s.customer_id = c.customer_id
        LEFT JOIN users u ON s.user_id = u.user_id
        ORDER BY s.sale_date DESC LIMIT 10";

$result = $conn->query($sql);
$transactions = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $transactions[] = [
            'name' => $row['first_name'] . ' ' . $row['last_name'],
            'meta' => $row['sale_date'] . ' • ' . $row['user_first_name'] . ' ' . $row['user_last_name'],
            'amount' => '₱' . number_format($row['total_amount'], 2)
        ];
    }
}
echo json_encode($transactions);
$conn->close();
?>
