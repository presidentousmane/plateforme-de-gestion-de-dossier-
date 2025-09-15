<?php
$servername = "localhost";
$username = "root"; // Remplace par ton identifiant
$password = ""; // Remplace par ton mot de passe
$dbname = "plateforme_gestion_yaye"; // Ta base de données

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Échec de la connexion: " . $conn->connect_error);
}

// Sélectionner uniquement les dossiers créés aujourd’hui
$sql = "SELECT id, titre, description, date_limite, statut 
        FROM dossiers 
        WHERE DATE(date_creation) = CURDATE()"; // Filtre sur la date actuelle

$result = $conn->query($sql);

$dossiers = [];

while ($row = $result->fetch_assoc()) {
    $dossiers[] = $row;
}

// Envoyer le JSON en réponse
echo json_encode($dossiers);

$conn->close();
?>
