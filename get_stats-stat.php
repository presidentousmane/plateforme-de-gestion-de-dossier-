<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

// Connexion MySQL
$conn = new mysqli($servername, $username, $password, $dbname);

// Vérifier la connexion
if ($conn->connect_error) {
    die(json_encode(["error" => "Connexion échouée : " . $conn->connect_error]));
}

// Activer l'affichage des erreurs SQL
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    // Nombre total de dossiers
    $sqlTotal = "SELECT COUNT(*) AS total FROM dossiers";
    $resultTotal = $conn->query($sqlTotal);
    $total = $resultTotal->fetch_assoc()["total"] ?? 0;

    // Nombre de dossiers "En cours"
    $sqlEnCours = "SELECT COUNT(*) AS en_cours FROM dossiers WHERE statut = 'En cours'";
    $resultEnCours = $conn->query($sqlEnCours);
    $en_cours = $resultEnCours->fetch_assoc()["en_cours"] ?? 0;

    // Nombre de dossiers "En étude"
    $sqlEnEtude = "SELECT COUNT(*) AS en_etude FROM dossiers WHERE statut = 'En étude'";
    $resultEnEtude = $conn->query($sqlEnEtude);
    $en_etude = $resultEnEtude->fetch_assoc()["en_etude"] ?? 0;

    // Nombre de dossiers "Clôturés"
    $sqlClotures = "SELECT COUNT(*) AS clotures FROM dossiers WHERE statut = 'Clôturé'";
    $resultClotures = $conn->query($sqlClotures);
    $clotures = $resultClotures->fetch_assoc()["clotures"] ?? 0;

    // Retourner les données sous format JSON
    header('Content-Type: application/json');
    $stats = [
        [
            'total' => $total,
            'en_cours' => $en_cours,
            'en_etude' => $en_etude,
            'clotures' => $clotures
        ]
    ];
    echo json_encode($stats); // Renvoi des données au format JSON
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}

$conn->close();
?>
