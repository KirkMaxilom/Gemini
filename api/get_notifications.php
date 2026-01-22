<?php
header('Content-Type: application/json');

include '../db_connect.php';

// Function to calculate "time ago" string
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


$response = [
    'success' => false,
    'data' => [],
    'error' => null
];

$sql = "SELECT id, type, title, message, is_read, created_at FROM notifications WHERE is_deleted = 0 ORDER BY created_at DESC";
$result = $conn->query($sql);

if ($result) {
    $notifications = [];
    while ($row = $result->fetch_assoc()) {
        $row['is_read'] = (bool)$row['is_read'];
        $row['time_ago'] = time_ago($row['created_at']);
        $notifications[] = $row;
    }
    $response['success'] = true;
    $response['data'] = $notifications;
} else {
    $response['error'] = "Error fetching notifications: " . $conn->error;
}

$conn->close();

echo json_encode($response);
?>