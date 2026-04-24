<?php
// fetch_data.php
require_once '../config.php';

header('Content-Type: application/json');

try {
    // Fetch Skills
    $skillsStmt = $pdo->query("SELECT * FROM skills");
    $skills = $skillsStmt->fetchAll();

    // Fetch Projects
    $projectsStmt = $pdo->query("SELECT * FROM projects");
    $projects = $projectsStmt->fetchAll();

    echo json_encode(array(
        "status" => "success",
        "data" => array(
            "skills" => $skills,
            "projects" => $projects
        )
    ));
} catch(PDOException $e) {
    echo json_encode(array("status" => "error", "message" => "Database error: " . $e->getMessage()));
}
?>
