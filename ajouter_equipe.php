<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connexion échouée : " . $conn->connect_error]));
}

// Vérifier les données envoyées
$data = json_decode(file_get_contents("php://input"), true);
if (!isset($data["nom_equipe"], $data["membres"], $data["dossier_id"])) {
    die(json_encode(["error" => "Données incomplètes"]));
}

// Insérer l'équipe
$nom_equipe = $conn->real_escape_string($data["nom_equipe"]);
$membres = implode(",", $data["membres"]); // Stocke les IDs sous forme "1,2,3"
$dossier_id = intval($data["dossier_id"]);

$sql = "INSERT INTO equipes (nom_equipe, membres, dossier_id) VALUES ('$nom_equipe', '$membres', $dossier_id)";
if ($conn->query($sql)) {
    echo json_encode(["success" => "Équipe ajoutée"]);
} else {
    echo json_encode(["error" => "Erreur SQL : " . $conn->error]);
}

$conn->close();
?>
