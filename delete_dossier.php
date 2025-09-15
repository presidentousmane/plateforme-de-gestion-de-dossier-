<?php
// Connexion à la base de données
try {
    $pdo = new PDO('mysql:host=localhost;dbname=plateforme_gestion_yaye', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Erreur de connexion à la base de données']);
    exit;
}

// Récupérer les données JSON envoyées par la requête POST
$data = json_decode(file_get_contents('php://input'), true);

// Vérifier si l'ID du dossier est bien passé
if (isset($data['dossierId'])) {
    $dossierId = $data['dossierId'];

    // Préparer la requête de suppression
    $sql = "DELETE FROM dossiers WHERE id = :id";
    $stmt = $pdo->prepare($sql);

    try {
        // Exécuter la requête
        $stmt->execute([':id' => $dossierId]);

        // Vérifier si le dossier a bien été supprimé
        if ($stmt->rowCount() > 0) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Aucun dossier trouvé avec cet ID']);
        }
    } catch (PDOException $e) {
        // Afficher l'erreur détaillée pour aider au débogage
        echo json_encode(['success' => false, 'error' => 'Erreur lors de la suppression du dossier: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'ID dossier manquant']);
}
?>
