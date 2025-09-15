<?php
// filepath: c:\xampp\htdocs\adminhub\update_progress.php
header('Content-Type: application/json');

// Récupérer les données envoyées en POST (JSON)
$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['dossierId'], $data['progress'])) {
    echo json_encode(['success' => false, 'error' => 'Paramètres manquants']);
    exit;
}

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($host, $user, $password, $dbname);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'error' => 'Erreur de connexion à la base de données']);
    exit;
}

$id = intval($data['dossierId']);
$progress = intval($data['progress']);

$stmt = $conn->prepare("UPDATE dossiers SET progress=? WHERE id=?");
$stmt->bind_param("ii", $progress, $id);

if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => $stmt->error]);
}
$stmt->close();
$conn->close();