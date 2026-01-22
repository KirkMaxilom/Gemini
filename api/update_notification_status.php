<?php
header('Content-Type: application/json');

include '../db_connect.php';

$response = [
    'success' => false,
    'error' => null
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (isset($data['id']) && isset($data['is_read'])) {
        $id = (int)$data['id'];
        $is_read = (int)(bool)$data['is_read']; // Sanitize to 0 or 1

        $stmt = $conn->prepare("UPDATE notifications SET is_read = ? WHERE id = ?");
        $stmt->bind_param("ii", $is_read, $id);

        if ($stmt->execute()) {
            if ($stmt->affected_rows > 0) {
                $response['success'] = true;
            } else {
                $response['error'] = "No notification found with the given ID or status was already the same.";
            }
        } else {
            $response['error'] = "Statement failed: " . $stmt->error;
        }
        $stmt->close();
    } else {
        $response['error'] = "Missing 'id' or 'is_read' in request.";
    }
} else {
    $response['error'] = "Invalid request method. Only POST is accepted.";
}

$conn->close();

echo json_encode($response);
?>