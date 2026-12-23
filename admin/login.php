<?php
require __DIR__ . '/config.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $u = trim($_POST['username'] ?? '');
    $p = trim($_POST['password'] ?? '');

    $u_len = strlen($u);
    $p_len = strlen($p);

    if ($u === '' || $p === '') {
        $error = 'Username and password are required.';
    } elseif ($u_len < 3 || $u_len > 50) {
        $error = 'Username must be between 3 and 50 characters.';
    } elseif ($p_len < 6 || $p_len > 100) {
        $error = 'Password must be between 6 and 100 characters.';
    } elseif (!preg_match('/^[A-Za-z0-9_.-]+$/', $u)) {
        $error = 'Username contains invalid characters.';
    } elseif (check_login($u, $p)) {
        $_SESSION['its_admin_logged_in'] = true;
        header('Location: index.php');
        exit;
    } else {
        $error = 'Incorrect username or password.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin Login – Ilan Tech Solutions</title>
<link rel="icon" type="image/x-icon" href="../assets/img/Logo/blue_its_logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Syne:wght@600;700;800&family=Nunito+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<style>
  :root{
    --bg:#f7efea; --bg2:#efe2da; --bg3:#ebddd3;
    --surface:#fbf8f5;
    --teal:#2563eb; --teal-dim:#1d4ed8; --teal-glow:rgba(37,99,235,0.08);
    --amber:#f59e0b; --amber-glow:rgba(245,158,11,0.10);
    --white:#2c2018; --text:#6e5a4e; --muted:#a9938a;
    --border:rgba(60,40,28,0.12); --border2:rgba(37,99,235,0.25);
    --danger:#dc2626;
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
 body{
    background: var(--bg) url('../assets/img/login_bg_3.jpg') center center / cover no-repeat;
    font-family:'Nunito Sans',sans-serif;
    min-height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:24px;
    position:relative;
    overflow:hidden;
}
  body::before{
    content:'';
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(37,99,235,0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37,99,235,0.05) 1px, transparent 1px);
    background-size:56px 56px;
  }
  .glow{
    position:fixed; z-index:0; pointer-events:none; border-radius:50%;
    filter:blur(10px);
  }
  .glow-1{ top:-120px; right:-100px; width:420px; height:420px;
    background:radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%); }
  .glow-2{ bottom:-140px; left:-100px; width:380px; height:380px;
    background:radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 70%); }

  .wrap{
    position:relative; z-index:1;
    width:100%; max-width:400px;
    opacity:0; animation:fadeUp 0.6s 0.1s ease forwards;
  }

  .brand{
    display:flex; align-items:center; justify-content:center; gap:10px;
    margin-bottom:28px;
  }
  .brand img{ height:34px; width:auto; }
  .brand-text{
    font-family:'Syne',sans-serif; font-size:14.5px; font-weight:700; color:var(--white);
  }

  .card{
    /* background:var(--surface); */
    background:#539ab9;
    border:1px solid var(--border);
    border-radius:20px;
    padding:38px 36px 34px;
    box-shadow:0 20px 50px rgba(26,31,54,0.10), 0 2px 8px rgba(26,31,54,0.05);
  }

  .icon-badge{
    width:46px; height:46px; border-radius:12px;
    background:var(--teal-glow); border:1px solid var(--border2);
    display:flex; align-items:center; justify-content:center;
    color:var(--teal); font-size:19px;
    margin-bottom:18px;
    margin-left:140px;
  }

  h1{
    font-family:'Playfair Display',serif;
    font-size:1.5rem; font-weight:800; color:var(--white);
    margin-bottom:6px; line-height:1.2;text-align:center;
  }
  p.sub{ color:white; font-size:13.5px; line-height:1.6; margin-bottom:26px; }

  .error{
    display:flex; align-items:center; gap:8px;
    background:rgba(220,38,38,0.07); border:1px solid rgba(220,38,38,0.22); color:var(--danger);
    padding:11px 14px; border-radius:10px; font-size:13px; font-weight:500; margin-bottom:20px;
  }
  .error i{ font-size:14px; flex-shrink:0; }

  .field{ margin-bottom:18px; }
  label{
    display:block; font-family:'Syne',sans-serif; font-size:10.5px; font-weight:700;
    letter-spacing:1.2px; text-transform:uppercase; color:#ffffff; margin-bottom:7px;
  }
  .input-wrap{ position:relative; }
  .input-wrap i{
    position:absolute; left:14px; top:50%; transform:translateY(-50%);
    color:var(--muted); font-size:14.5px; pointer-events:none;
  }
  input{
    width:100%; padding:12px 14px 12px 40px;
    border:1.5px solid var(--border); border-radius:10px;
    font-size:14px; font-family:'Nunito Sans',sans-serif; color:var(--white);
    background:#fff;
    transition:border-color 0.2s ease, box-shadow 0.2s ease;
  }
  input:focus{
    outline:none; border-color:var(--teal);
    box-shadow:0 0 0 3px var(--teal-glow);
  }
 .toggle-pw{
    position: absolute;
    right: 12px;
    top: 50%;
    margin-left: -20px;
    transform: translateY(-50%);
    width: 24px;          /* fixed width */
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    color: var(--muted);
    cursor: pointer;
    padding: 0;
}

.toggle-pw i{
    font-size: 16px;
    margin: 0;           /* remove margin-left */
}

.toggle-pw:hover{
    color: var(--teal);
}

  button.submit{
    width:100%; padding:13px; margin-top:6px;
    border:none; border-radius:10px;
    background:linear-gradient(90deg, var(--teal), var(--teal-dim));
    color:#fff; font-family:'Syne',sans-serif; font-weight:700; font-size:13.5px;
    letter-spacing:0.6px; cursor:pointer;
    display:flex; align-items:center; justify-content:center; gap:8px;
    transition:transform 0.15s ease, box-shadow 0.2s ease;
    box-shadow:0 6px 18px rgba(37,99,235,0.25);
  }
  button.submit:hover{ transform:translateY(-1px); box-shadow:0 8px 22px rgba(37,99,235,0.32); }
  button.submit:active{ transform:translateY(0); }

  .footnote{
    text-align:center; margin-top:22px; font-size:12px; color:var(--muted);
  }

  @keyframes fadeUp{
    from{ opacity:0; transform:translateY(16px); }
    to{ opacity:1; transform:translateY(0); }
  }

  @media (max-width:420px){
    .card{ padding:30px 24px 26px; }
  }
</style>
</head>
<body>
  <div class="glow glow-1"></div>
  <div class="glow glow-2"></div>

  <div class="wrap">
    <!-- <div class="brand"> -->
      <!-- <img src="../assets/img/Logo/ITS-10.png" alt="Ilan Tech Solutions" onerror="this.style.display='none'"> -->
      <!-- <span class="brand-text">Ilan Tech Solutions</span> -->
    <!-- </div> -->

    <div class="card">
      <!-- <div class="icon-badge"><i class="bi bi-shield-lock-fill"></i></div> -->
       <!-- <img src="../assets/img/Logo/ITS-10.png" alt="Ilan Tech Solutions" onerror="this.style.display='none'"> -->
       <img src="../assets/img/Logo/ITS-10.png" alt="Ilan Tech Solutions" onerror="this.style.display='none'" style="
    height: 40px;
    width: 45px;
    margin-left: 140px;">
      <h1>Team Page Admin</h1>
      <p class="sub" style="
    text-align: center;">Sign in to control which employees are visible on the public team page.</p>

      <?php if ($error): ?>
        <div class="error"><i class="bi bi-exclamation-circle-fill"></i><?= htmlspecialchars($error) ?></div>
      <?php endif; ?>

      <form method="POST" novalidate>
        <div class="field">
          <label for="username">Username</label>
          <div class="input-wrap">
            <i class="bi bi-person-fill"></i>
           <input type="text" id="username" name="username" autocomplete="username"
       required autofocus minlength="3" maxlength="50">
          </div>
        </div>
        <div class="field">
          <label for="password">Password</label>
          <div class="input-wrap">
            <i class="bi bi-lock-fill"></i>
            <input type="password" id="password" name="password" autocomplete="current-password"
       required minlength="6" maxlength="100">
            <button type="button" class="toggle-pw" id="togglePw" aria-label="Show password">
              <i class="bi bi-eye"></i>
            </button>
          </div>
        </div>
        <button type="submit" class="submit"><i class="bi bi-box-arrow-in-right"></i> Sign In</button>
      </form>
    </div>

    <p class="footnote">Restricted access · Ilan Tech Solutions Pvt. Ltd.</p>
  </div>

  <script>
    const pwInput = document.getElementById('password');
const toggleBtn = document.getElementById('togglePw');
const toggleIcon = toggleBtn.querySelector('i');

toggleBtn.addEventListener('click', () => {
    if (pwInput.type === 'password') {
        pwInput.type = 'text';
        toggleIcon.className = 'bi bi-eye-slash';
    } else {
        pwInput.type = 'password';
        toggleIcon.className = 'bi bi-eye';
    }
});
  </script>
</body>
</html>