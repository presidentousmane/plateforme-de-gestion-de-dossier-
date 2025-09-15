<?php
include 'db_connection.php'; // Connexion à la base de données

// Récupérer le terme de recherche envoyé par la requête AJAX
$search = isset($_POST['search']) ? $_POST['search'] : '';

// Requête SQL pour rechercher les dossiers dans la base de données
$query = "SELECT * FROM dossiers WHERE titre LIKE ?";
$stmt = $conn->prepare($query);

// Ajout de '%' pour effectuer une recherche partielle
$searchTerm = '%' . $search . '%';
$stmt->bind_param('s', $searchTerm);
$stmt->execute();
$result = $stmt->get_result();

// Tableau pour stocker les résultats
$dossiers = [];
while ($row = $result->fetch_assoc()) {
    $dossiers[] = $row;
}

// Retourner les résultats sous forme de JSON
echo json_encode($dossiers);

$stmt->close();
$conn->close();
?>
