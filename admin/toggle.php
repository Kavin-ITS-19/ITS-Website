<?php
require __DIR__ . '/config.php';
require_login();

header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'] ?? null;
$active = $input['active'] ?? null;

if (!$id || !in_array($active, [true, false], true)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing or invalid id/active value.']);
    exit;
}

if (!file_exists(EMPLOYEES_JSON_PATH)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'employees.json not found.']);
    exit;
}

$data = json_decode(file_get_contents(EMPLOYEES_JSON_PATH), true);
if (!$data || !isset($data['employees'])) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not parse employees.json.']);
    exit;
}

$found = false;
foreach ($data['employees'] as &$emp) {
    if ($emp['id'] === $id) {
        $emp['active'] = $active;
        $found = true;
        break;
    }
}
unset($emp);

if (!$found) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'Employee not found.']);
    exit;
}

// Write with locking to avoid corruption from concurrent saves
$fp = fopen(EMPLOYEES_JSON_PATH, 'c+');
if (!$fp || !flock($fp, LOCK_EX)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not lock file for writing.']);
    exit;
}
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['ok' => true]);
