<?php
header('Content-Type: application/json');
require_once $_SERVER['DOCUMENT_ROOT'] . '/xampp/capstone/db_connect.php';

$response = ['success' => false, 'message' => 'An unknown error occurred.'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    // Basic validation
    if (empty($data['name']) || empty($data['sku']) || !isset($data['stock']) || !isset($data['price'])) {
        $response['message'] = 'Missing required fields.';
        echo json_encode($response);
        exit;
    }

    $name = $data['name'];
    $sku = $data['sku'];
    $stock = floatval($data['stock']);
    $price = floatval($data['price']);
    $category = $data['category'] ?? 'Uncategorized';
    // Description is ignored as the column does not exist.

    $conn->begin_transaction();

    try {
        // Insert into products table
        $product_sql = "INSERT INTO products (variety, sku, unit_price, grade) VALUES (?, ?, ?, ?)";
        $product_stmt = $conn->prepare($product_sql);
        $product_stmt->bind_param("ssds", $name, $sku, $price, $category);
        $product_stmt->execute();
        
        $product_id = $conn->insert_id;

        // Insert initial stock into inventory_transactions
        if ($stock > 0) {
            $inv_sql = "INSERT INTO inventory_transactions (product_id, qty_kg, reference_type, type) VALUES (?, ?, 'purchase', 'in')";
            $inv_stmt = $conn->prepare($inv_sql);
            $inv_stmt->bind_param("id", $product_id, $stock);
            $inv_stmt->execute();
        }

        $conn->commit();
        $response['success'] = true;
        $response['message'] = 'Product added successfully!';
        $response['new_product_id'] = $product_id;

    } catch (mysqli_sql_exception $exception) {
        $conn->rollback();
        $response['message'] = 'Database error: ' . $exception->getMessage();
    }

} else {
    $response['message'] = 'Invalid request method.';
}

echo json_encode($response);
$conn->close();
?>
