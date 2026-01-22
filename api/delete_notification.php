<?php
header('Content-Type: application/json');

include '../db_connect.php';

$response = [
    'success' => false,
    'error' => null
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['id'])) {
        $id = (int)$data['id'];
        
        // Soft delete by setting is_deleted to 1
        $stmt = $conn->prepare("UPDATE notifications SET is_deleted = 1 WHERE id = ?");
        $stmt->bind_param("i", $id);

        if ($stmt->execute()) {
            if ($stmt->affected_rows > 0) {
                $response['success'] = true;
            } else {
                $response['error'] = "No notification found with the given ID.";
            }
        } else {
            $response['error'] = "Statement failed: " . $stmt->error;
        }
        $stmt->close();
    } else {
        $response['error'] = "Missing 'id' in request.";
    }
} else {
    $response['error'] = "Invalid request method. Only POST is accepted.";
}

$conn->close();

echo json_encode($response);
?>