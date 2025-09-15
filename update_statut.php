<?php
try {
    $pdo = new PDO('mysql:host=localhost;dbname=plateforme_gestion_yaye', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Erreur de connexion à la base de données']);
    exit;
}

// Vérifier si les données nécessaires sont reçues
if (isset($_POST['dossierId']) && isset($_POST['statut'])) {
    $dossierId = $_POST['dossierId'];
    $nouveauStatut = $_POST['statut'];

    // Vérifier que le statut est valide
    $statutsValides = ['En cours', 'Clôturé', 'En étude'];
    if (!in_array($nouveauStatut, $statutsValides)) {
        echo json_encode(['success' => false, 'error' => 'Statut invalide']);
        exit;
    }

    // Mettre à jour le statut dans la base de données
    $sql = "UPDATE dossiers SET statut = :statut WHERE id = :id";
    $stmt = $pdo->prepare($sql);

    try {
        $stmt->execute([':statut' => $nouveauStatut, ':id' => $dossierId]);

        if ($stmt->rowCount() > 0) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Aucune modification effectuée']);
        }
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'error' => 'Erreur lors de la mise à jour du statut']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Données manquantes']);
}
?>
