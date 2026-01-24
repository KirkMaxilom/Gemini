<?php
header('Content-Type: application/json');
include_once '../db_connect.php'; // Adjust path if necessary

$response = array('success' => false, 'data' => [], 'error' => '');

try {
    $stmt = $conn->prepare("SELECT id, type, title, message, is_read, created_at FROM notifications WHERE is_deleted = 0 ORDER BY created_at DESC");
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    $stmt->execute();
    $result = $stmt->get_result();

    $notifications = [];
    while ($row = $result->fetch_assoc()) {
        $row['is_read'] = (bool)$row['is_read']; // Convert tinyint to boolean
        $row['time_ago'] = time_ago($row['created_at']); // Calculate time ago

        // Ensure type is in lowercase for CSS class consistency
        $row['type'] = strtolower($row['type']);

        $notifications[] = $row;
    }

    $response['success'] = true;
    $response['data'] = $notifications;

    $stmt->close();
} catch (Exception $e) {
    $response['error'] = $e->getMessage();
    http_response_code(500);
}

$conn->close();
echo json_encode($response);


// Helper function to calculate time ago
function time_ago($datetime, $full = false) {
    $now = new DateTime;
    $ago = new DateTime($datetime);
    $diff = $now->diff($ago);

    $diff->w = floor($diff->d / 7);
    $diff->d -= $diff->w * 7;

    $string = array(
        'y' => 'year',
        'm' => 'month',
        'w' => 'week',
        'd' => 'day',
        'h' => 'hour',
        'i' => 'minute',
        's' => 'second',
    );
    foreach ($string as $k => &$v) {
        if ($diff->$k) {
            $v = $diff->$k . ' ' . $v . ($diff->$k > 1 ? 's' : '');
        } else {
            unset($string[$k]);
        }
    }

    if (!$full) $string = array_slice($string, 0, 1);
    return $string ? implode(', ', $string) . ' ago' : 'just now';
}

?>