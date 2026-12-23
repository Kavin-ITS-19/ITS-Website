<?php
require __DIR__ . '/config.php';
require_login();

$data = json_decode(file_get_contents(EMPLOYEES_JSON_PATH), true);
$employees = $data['employees'] ?? [];

// Group by category for display
$groups = [
    'filter-app'         => ['label' => 'Leadership',    'items' => []],
    'filter-card'        => ['label' => 'HR & Admin',    'items' => []],
    'filter-Executives'  => ['label' => 'Executives',    'items' => []],
    'filter-web'         => ['label' => 'Technical Crew','items' => []],
];
foreach ($employees as $emp) {
    $cat = $emp['category'] ?? 'filter-web';
    if (isset($groups[$cat])) $groups[$cat]['items'][] = $emp;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Team Page Admin – Ilan Tech Solutions</title>
<link rel="icon" type="image/x-icon" href="../assets/img/Logo/blue_its_logo.jpg">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Nunito+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --bg:#f7efea; --surface:#fbf8f5; --surface2:#f2e6dd; --teal:#2563eb; --teal-dim:#1d4ed8;
    --white:#2c2018; --text:#6e5a4e; --muted:#a9938a; --border:rgba(60,40,28,0.14);
    --amber:#f59e0b; --active:#16a34a; --inactive:#a9938a;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{ background:var(--bg); font-family:'Nunito Sans',sans-serif; color:var(--white); padding-bottom:60px;}
  header{
    background:var(--surface); border-bottom:1px solid var(--border);
    padding:18px 32px; display:flex; align-items:center; justify-content:space-between;
    position:sticky; top:0; z-index:10; gap:24px; flex-wrap:wrap;
  }
  header h1{ font-family:'Syne',sans-serif; font-size:16px; font-weight:800; }
  header .sub{ font-size:12.5px; color:var(--muted); margin-top:2px; }
  header a{
    font-family:'Syne',sans-serif; font-size:12.5px; font-weight:700; color:var(--teal);
    text-decoration:none; border:1.5px solid var(--teal); padding:8px 16px; border-radius:8px;
  }
  header a:hover{ background:rgba(37,99,235,0.08); }

  .search-wrap{
    position:relative; flex:1; max-width:320px; min-width:180px;
  }
  .search-wrap i{ display:none; }
  #searchInput{
    width:100%; padding:9px 14px; border:1.5px solid var(--border); border-radius:8px;
    font-size:13px; font-family:'Nunito Sans',sans-serif; color:var(--white); background:#fff;
    transition:border-color 0.2s ease, box-shadow 0.2s ease;
  }
  #searchInput:focus{ outline:none; border-color:var(--teal); box-shadow:0 0 0 3px rgba(37,99,235,0.10); }
  #searchInput::placeholder{ color:var(--muted); }

  main{ max-width:1200px; margin:0 auto; padding:28px 24px; }
  .group{ margin-bottom:36px; }
  .group h2{
    font-family:'Syne',sans-serif; font-size:12px; font-weight:700; letter-spacing:2px;
    text-transform:uppercase; color:var(--teal); margin-bottom:14px;
    display:flex; align-items:center; gap:10px;
  }
  .group h2::after{ content:''; flex:1; height:1px; background:var(--border); }
  .group.hidden-group{ display:none; }

  .grid{
    display:grid;
    grid-template-columns:repeat(3, 1fr);
    gap:10px;
  }
  .row{
    display:flex; align-items:center; justify-content:space-between; gap:12px;
    background:var(--surface); border:1px solid var(--border); border-radius:12px;
    padding:12px 14px;
  }
  .row.inactive{ opacity:0.55; }
  .row.hidden-row{ display:none; }
  .who{ display:flex; align-items:center; gap:10px; min-width:0; }
  .avatar{
    width:38px; height:38px; border-radius:50%; object-fit:cover; background:var(--surface2);
    flex-shrink:0; border:1px solid var(--border);
  }
  .name{ font-family:'Syne',sans-serif; font-weight:700; font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .role{ font-size:11.5px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .status-label{ font-size:10.5px; font-weight:700; letter-spacing:0.5px; white-space:nowrap; }
  .status-label.on{ color:var(--active); }
  .status-label.off{ color:var(--inactive); }
  .toggle{
    position:relative; width:42px; height:22px; border-radius:14px; background:var(--inactive);
    border:none; cursor:pointer; flex-shrink:0; transition:background 0.2s ease;
  }
  .toggle.on{ background:var(--active); }
  .toggle .knob{
    position:absolute; top:3px; left:3px; width:16px; height:16px; border-radius:50%;
    background:#fff; transition:transform 0.2s ease; box-shadow:0 1px 3px rgba(0,0,0,0.3);
  }
  .toggle.on .knob{ transform:translateX(20px); }
  .right{ display:flex; flex-direction:column; align-items:flex-end; gap:6px; flex-shrink:0; }
  .toast{
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--white); color:#fff; padding:10px 20px; border-radius:8px; font-size:13px;
    opacity:0; pointer-events:none; transition:all 0.25s ease; font-family:'Syne',sans-serif; font-weight:600;
  }
  .toast.show{ opacity:1; transform:translateX(-50%) translateY(0); }
  .toast.error{ background:#dc2626; }
  .empty{ font-size:13px; color:var(--muted); padding:12px 4px; }
  .no-results{ display:none; text-align:center; color:var(--muted); font-size:13px; padding:40px 0; }

  @media (max-width:900px){
    .grid{ grid-template-columns:repeat(2, 1fr); }
  }
  @media (max-width:600px){
    .grid{ grid-template-columns:1fr; }
    header{ flex-direction:column; align-items:stretch; }
    .search-wrap{ max-width:none; }
  }
</style>
</head>
<body>
<header>
  <div>
    <h1>Team Page Admin</h1>
    <div class="sub">Toggle who appears on the public Team page</div>
  </div>
  <div class="search-wrap">
    <input type="text" id="searchInput" placeholder="Filter by name..." autocomplete="off">
  </div>
  <a href="logout.php">Sign Out</a>
</header>

<main>
  <?php foreach ($groups as $cat => $g): ?>
    <div class="group" data-group>
      <h2><?= htmlspecialchars($g['label']) ?></h2>
      <?php if (empty($g['items'])): ?>
        <div class="empty">No one in this group yet.</div>
      <?php else: ?>
        <div class="grid">
        <?php foreach ($g['items'] as $emp): ?>
          <div class="row <?= $emp['active'] ? '' : 'inactive' ?>"
               data-id="<?= htmlspecialchars($emp['id']) ?>"
               data-name="<?= htmlspecialchars(strtolower($emp['name'])) ?>">
            <div class="who">
              <img class="avatar" src="../<?= htmlspecialchars($emp['photo']) ?>" alt=""
                   onerror="this.style.visibility='hidden'">
              <div style="min-width:0;">
                <div class="name"><?= htmlspecialchars($emp['name']) ?></div>
                <div class="role"><?= htmlspecialchars($emp['roleBadge'] ?? $emp['dept'] ?? '') ?></div>
              </div>
            </div>
            <div class="right">
              <span class="status-label <?= $emp['active'] ? 'on' : 'off' ?>">
                <?= $emp['active'] ? 'ACTIVE' : 'HIDDEN' ?>
              </span>
              <button class="toggle <?= $emp['active'] ? 'on' : '' ?>" aria-label="Toggle visibility">
                <span class="knob"></span>
              </button>
            </div>
          </div>
        <?php endforeach; ?>
        </div>
      <?php endif; ?>
    </div>
  <?php endforeach; ?>
  <div class="no-results" id="noResults">No employees match your search.</div>
</main>

<div class="toast" id="toast"></div>

<script>
function showToast(msg, isError){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (isError ? ' error' : '');
  setTimeout(() => { t.className = 'toast'; }, 2200);
}

document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', async () => {
    const row = btn.closest('.row');
    const id = row.dataset.id;
    const willBeActive = !btn.classList.contains('on');
    btn.disabled = true;

    try {
      const res = await fetch('toggle.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, active: willBeActive })
      });
      const result = await res.json();
      if (!result.ok) throw new Error(result.error || 'Save failed');

      btn.classList.toggle('on', willBeActive);
      row.classList.toggle('inactive', !willBeActive);
      const label = row.querySelector('.status-label');
      label.textContent = willBeActive ? 'ACTIVE' : 'HIDDEN';
      label.className = 'status-label ' + (willBeActive ? 'on' : 'off');
      showToast(willBeActive ? 'Now visible on team page' : 'Hidden from team page');
    } catch (err) {
      showToast('Could not save — try again', true);
    } finally {
      btn.disabled = false;
    }
  });
});

// Name filter
const searchInput = document.getElementById('searchInput');
const allGroups = document.querySelectorAll('[data-group]');
const noResults = document.getElementById('noResults');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let totalVisible = 0;

  allGroups.forEach(group => {
    const rows = group.querySelectorAll('.row');
    let visibleInGroup = 0;

    rows.forEach(row => {
      const matches = row.dataset.name.includes(query);
      row.classList.toggle('hidden-row', !matches);
      if (matches) visibleInGroup++;
    });

    totalVisible += visibleInGroup;
    // Hide whole group heading if nothing in it matches (only when there were rows to begin with)
    group.classList.toggle('hidden-group', rows.length > 0 && visibleInGroup === 0);
  });

  noResults.style.display = (query && totalVisible === 0) ? 'block' : 'none';
});
</script>
</body>
</html>