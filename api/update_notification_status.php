<?php
header('Content-Type: application/json');
include_once '../db_connect.php'; // Adjust path if necessary

$response = array('success' => false, 'error' => '');

// Get the POST data
$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'] ?? null;
$is_read = $input['is_read'] ?? null;

if ($id === null || $is_read === null) {
    $response['error'] = 'Invalid input. Notification ID and read status are required.';
    echo json_encode($response);
    exit();
}

try {
    $stmt = $conn->prepare("UPDATE notifications SET is_read = ? WHERE id = ?");
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    // Bind parameters: 'i' for integer, 'i' for integer (is_read is TINYINT(1) so it's treated as an int)
    $stmt->bind_param("ii", $is_read, $id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $response['success'] = true;
        } else {
            $response['error'] = 'Notification not found or status already set.';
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
