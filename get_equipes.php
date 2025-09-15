<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connexion échouée : " . $conn->connect_error]));
}

// Récupérer les équipes
$sql = "SELECT e.id, e.nom_equipe, e.membres, d.titre AS dossier 
        FROM equipes e 
        JOIN dossiers d ON e.dossier_id = d.id";
$result = $conn->query($sql);

$equipes = [];
while ($row = $result->fetch_assoc()) {
    // Transformer les IDs en une liste de noms
    $membres_ids = explode(",", $row["membres"]);
    $membres_noms = [];

    foreach ($membres_ids as $id) {
        $res_membre = $conn->query("SELECT nom FROM membres WHERE id = $id");
        if ($membre = $res_membre->fetch_assoc()) {
            $membres_noms[] = $membre["nom"];
        }
    }
    $row["membres"] = implode(", ", $membres_noms);
    $equipes[] = $row;
}

header('Content-Type: application/json');
echo json_encode($equipes);

$conn->close();
?>
