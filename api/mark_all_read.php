<?php
header('Content-Type: application/json');
include_once '../db_connect.php'; // Adjust path if necessary

$response = array('success' => false, 'error' => '');

try {
    $stmt = $conn->prepare("UPDATE notifications SET is_read = 1 WHERE is_deleted = 0");
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    
    if ($stmt->execute()) {
        $response['success'] = true;
    } else {
        throw new Exception("Execute failed: " . $stmt->error);
    }

    $stmt->close();
} catch (Exception $e) {
    $response['error'] = $e->getMessage();
    http_response_code(500);
}

$conn->close();
echo json_encode($response);
?>
