<?php
session_start();
include '../db_connect.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'User not logged in.']);
    exit();
}

$userId = $_SESSION['user_id'];
$data = json_decode(file_get_contents('php://input'), true);

$firstName = $data['firstName'] ?? '';
$lastName = $data['lastName'] ?? '';
$phone = $data['phone'] ?? '';
$currentPassword = $data['currentPassword'] ?? '';
$newPassword = $data['newPassword'] ?? '';

// Fetch current user data
$stmt = $conn->prepare("SELECT password FROM users WHERE user_id = ?");
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
$stmt->close();

if (!$user) {
    echo json_encode(['success' => false, 'message' => 'User not found.']);
    exit();
}

// Update basic information
$stmt = $conn->prepare("UPDATE users SET first_name = ?, last_name = ?, phone = ? WHERE user_id = ?");
$stmt->bind_param("sssi", $firstName, $lastName, $phone, $userId);
$stmt->execute();
$stmt->close();

// Update password if provided
if (!empty($currentPassword) && !empty($newPassword)) {
    // In a real application, you would use password_verify() here
    if ($currentPassword === $user['password']) {
        // In a real application, you would use password_hash() here
        $stmt = $conn->prepare("UPDATE users SET password = ? WHERE user_id = ?");
        $stmt->bind_param("si", $newPassword, $userId);
        $stmt->execute();
        $stmt->close();
    } else {
        echo json_encode(['success' => false, 'message' => 'Incorrect current password.']);
        exit();
    }
}

echo json_encode(['success' => true]);

$conn->close();
?>
