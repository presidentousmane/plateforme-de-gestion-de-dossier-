<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connexion échouée : " . $conn->connect_error]));
}

// Sélectionner les membres actifs
$sql = "SELECT id, nom FROM membres ORDER BY RAND()"; 
$result = $conn->query($sql);
$membres = [];

while ($row = $result->fetch_assoc()) {
    $membres[] = $row;
}

header('Content-Type: application/json');
echo json_encode($membres);

$conn->close();
?>
