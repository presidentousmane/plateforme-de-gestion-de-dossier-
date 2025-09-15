<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Échec de la connexion: " . $conn->connect_error);
}

// AJOUTE date_debut ici !
$sql = "SELECT id, titre, description, date_debut, date_limite, statut, progress FROM dossiers";
$result = $conn->query($sql);

$dossiers = [];

while ($row = $result->fetch_assoc()) {
    $dossiers[] = $row;
}

echo json_encode($dossiers);

$conn->close();
?>