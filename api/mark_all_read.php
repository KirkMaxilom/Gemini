<?php
header('Content-Type: application/json');

include '../db_connect.php';

$response = [
    'success' => false,
    'error' => null
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $sql = "UPDATE notifications SET is_read = 1 WHERE is_read = 0";

    if ($conn->query($sql) === TRUE) {
        $response['success'] = true;
        // The 'affected_rows' property can tell you how many rows were changed.
        $response['affected_rows'] = $conn->affected_rows;
    } else {
        $response['error'] = "Error updating records: " . $conn->error;
    }
} else {
    $response['error'] = "Invalid request method. Only POST is accepted.";
}

$conn->close();

echo json_encode($response);
?>