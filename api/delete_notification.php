<?php
header('Content-Type: application/json');
include_once '../db_connect.php'; // Adjust path if necessary

$response = array('success' => false, 'error' => '');

// Get the POST data
$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'] ?? null;

if ($id === null) {
    $response['error'] = 'Invalid input. Notification ID is required.';
    echo json_encode($response);
    exit();
}

try {
    $stmt = $conn->prepare("UPDATE notifications SET is_deleted = 1 WHERE id = ?");
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $response['success'] = true;
        } else {
            $response['error'] = 'Notification not found or already deleted.';
        }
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
