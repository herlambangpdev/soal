<?php
header('Content-Type: application/json');

require_once 'config.php';

// Pastikan kolom 'type' ada di tabel (auto-migrate sederhana)
try {
    $pdo->exec("ALTER TABLE lsp_questions ADD COLUMN IF NOT EXISTS question_type VARCHAR(50) DEFAULT 'sensus_ekonomi'");
} catch (PDOException $e) {
    // Kolom mungkin sudah ada atau tidak support IF NOT EXISTS, abaikan
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Fetch all user progress if requested
        if (isset($_GET['action']) && $_GET['action'] === 'progress') {
            try {
                $stmt = $pdo->query("SELECT contributor, question_type, COUNT(*) as count FROM lsp_questions GROUP BY contributor, question_type");
                $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                $progress = [];
                foreach ($results as $row) {
                    $user = $row['contributor'];
                    $type = $row['question_type'];
                    if (!isset($progress[$user])) {
                        $progress[$user] = ['sensus_ekonomi' => 0, 'rumah_tangga' => 0];
                    }
                    $progress[$user][$type] = (int)$row['count'];
                }
                
                echo json_encode(['status' => 'success', 'data' => $progress]);
            } catch(PDOException $e) {
                echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
            }
            break;
        }

        // Fetch questions for specific user, optionally filtered by type
        try {
            if (isset($_GET['user']) && !empty($_GET['user'])) {
                if (isset($_GET['type']) && !empty($_GET['type'])) {
                    $stmt = $pdo->prepare("SELECT * FROM lsp_questions WHERE contributor = ? AND question_type = ? ORDER BY created_at DESC");
                    $stmt->execute([$_GET['user'], $_GET['type']]);
                } else {
                    $stmt = $pdo->prepare("SELECT * FROM lsp_questions WHERE contributor = ? ORDER BY created_at DESC");
                    $stmt->execute([$_GET['user']]);
                }
                $questions = $stmt->fetchAll(PDO::FETCH_ASSOC);
            } else {
                $questions = [];
            }

            // Format output to match frontend expectation
            $formatted = array_map(function($q) {
                return [
                    'id'            => (int)$q['id'],
                    'contributor'   => $q['contributor'],
                    'question'      => $q['question_text'],
                    'options'       => [$q['a'], $q['b'], $q['c'], $q['d']],
                    'correctAnswer' => $q['correct_answer'],
                    'type'          => $q['question_type'] ?? 'sensus_ekonomi'
                ];
            }, $questions);

            echo json_encode(['status' => 'success', 'data' => $formatted]);
        } catch(PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'POST':
        // Add new question
        $data = json_decode(file_get_contents('php://input'), true);

        if (isset($data['contributor']) && isset($data['question']) && isset($data['options']) && isset($data['correctAnswer'])) {
            try {
                $questionType = isset($data['type']) ? $data['type'] : 'sensus_ekonomi';

                $stmt = $pdo->prepare("INSERT INTO lsp_questions (contributor, question_text, a, b, c, d, correct_answer, question_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

                $stmt->execute([
                    $data['contributor'],
                    $data['question'],
                    $data['options'][0],
                    $data['options'][1],
                    $data['options'][2],
                    $data['options'][3],
                    $data['correctAnswer'],
                    $questionType
                ]);

                $newId = $pdo->lastInsertId();
                echo json_encode(['status' => 'success', 'message' => 'Question added', 'id' => $newId]);
            } catch(PDOException $e) {
                echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Invalid data provided']);
        }
        break;

    case 'DELETE':
        // Delete a question
        if (isset($_GET['id'])) {
            try {
                $stmt = $pdo->prepare("DELETE FROM lsp_questions WHERE id = ?");
                $stmt->execute([$_GET['id']]);
                echo json_encode(['status' => 'success', 'message' => 'Question deleted']);
            } catch(PDOException $e) {
                echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'ID not provided']);
        }
        break;

    case 'PUT':
        // Update an existing question
        if (isset($_GET['id'])) {
            $data = json_decode(file_get_contents('php://input'), true);
            if (isset($data['question']) && isset($data['options']) && isset($data['correctAnswer'])) {
                try {
                    $stmt = $pdo->prepare("UPDATE lsp_questions SET question_text = ?, a = ?, b = ?, c = ?, d = ?, correct_answer = ? WHERE id = ?");
                    $stmt->execute([
                        $data['question'],
                        $data['options'][0],
                        $data['options'][1],
                        $data['options'][2],
                        $data['options'][3],
                        $data['correctAnswer'],
                        $_GET['id']
                    ]);
                    echo json_encode(['status' => 'success', 'message' => 'Question updated']);
                } catch(PDOException $e) {
                    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
                }
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Invalid data provided']);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'ID not provided']);
        }
        break;

    default:
        echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
        break;
}
?>
