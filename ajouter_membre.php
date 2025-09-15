<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
header('Content-Type: application/json');

// Lire les données JSON
$data = json_decode(file_get_contents('php://input'), true);

// Vérification des champs
if (!isset($data['nom'], $data['email'])) {
    echo json_encode(['success' => false, 'error' => 'Paramètres manquants']);
    exit;
}

// Connexion MySQL
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

// ✅ Correction ici
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(['success' => false, 'error' => 'Erreur de connexion à la base de données']);
    exit;
}

$nom = $conn->real_escape_string($data['nom']);
$email = $conn->real_escape_string($data['email']);

$sql = "INSERT INTO membres (nom, email) VALUES ('$nom', '$email')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => $conn->error]);
}

$conn->close();
