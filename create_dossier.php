<?php
header("Content-Type: application/json");

// Connexion à la base de données
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Échec de la connexion: " . $conn->connect_error]);
    exit();
}

// Récupération des données JSON envoyées par JavaScript
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Données invalides"]);
    exit();
}

$titre = $data['titre'];
$description = $data['description'];
$date_limite = $data['dateLimite']; // Correction du nom de la variable

$sql = "INSERT INTO dossiers (titre, description, date_limite, statut) VALUES (?, ?, ?, 'Encours')";
$stmt = $conn->prepare($sql);

if ($stmt) {
    $stmt->bind_param("sss", $titre, $description, $date_limite);
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Dossier ajouté avec succès"]);
    } else {
        echo json_encode(["success" => false, "message" => "Erreur: " . $stmt->error]);
    }
    $stmt->close();
} else {
    echo json_encode(["success" => false, "message" => "Erreur de préparation de requête"]);
}

$conn->close();
?>
