<?php
require_once '../config.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if(!$data) {
        $data = $_POST;
    }

    $name = isset($data["name"]) ? trim($data["name"]) : '';
    $email = isset($data["email"]) ? trim($data["email"]) : '';
    $message = isset($data["message"]) ? trim($data["message"]) : '';

    if (empty($name) || empty($email) || empty($message)) {
        echo json_encode(["status" => "error", "message" => "ALL_FIELDS_REQUIRED"]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["status" => "error", "message" => "INVALID_SIGNAL_ADDR"]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
        if ($stmt->execute([$name, $email, $message])) {
            echo json_encode(["status" => "success", "message" => "SIGNAL_RELAY_SUCCESSFUL"]);
        } else {
            echo json_encode(["status" => "error", "message" => "RELAY_FAILURE"]);
        }
    } catch(PDOException $e) {
        echo json_encode(["status" => "error", "message" => "SYSTEM_FAULT: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "INVALID_HANDSHAKE"]);
}
?>
