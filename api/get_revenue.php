<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$sql = "SELECT SUM(total_amount) AS total_revenue FROM sales";
$result = $conn->query($sql);

$total_revenue = 0;
if ($result) {
    $row = $result->fetch_assoc();
    $total_revenue = $row['total_revenue'] ?? 0;
}

echo json_encode(['total_revenue' => $total_revenue]);

$conn->close();
?>