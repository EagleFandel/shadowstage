// game.js — ShadowStage v0.1 主循环
// 依赖: puppet.js (Puppet 类), ai.js (TigerAI 类)

(function() {
  'use strict';

  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // ============== 输入 ==============
  const keys = {};
  const gamepad = { leftX: 0, leftY: 0, btnA: false, btnB: false, btnX: false, btnY: false };

  window.addEventListener('keydown', e => { keys[e.code] = true; if (e.code === 'KeyR') restart(); });
  window.addEventListener('keyup',   e => { keys[e.code] = false; });

  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads[0];
    if (!gp) return;
    const DEAD = 0.15;
    gamepad.leftX = Math.abs(gp.axes[0]) > DEAD ? gp.axes[0] : 0;
    gamepad.leftY = Math.abs(gp.axes[1]) > DEAD ? gp.axes[1] : 0;
    // 按钮映射 (Xbox 按键常见 layout)
    gamepad.btnA = gp.buttons[0]?.pressed; // A
    gamepad.btnB = gp.buttons[1]?.pressed; // B
    gamepad.btnX = gp.buttons[2]?.pressed; // X
    gamepad.btnY = gp.buttons[3]?.pressed; // Y
  }

  function inputAxis() {
    let x = 0, y = 0;
    if (keys['KeyA'] || keys['ArrowLeft'])  x -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) x += 1;
    if (keys['KeyW'] || keys['ArrowUp'])    y -= 1;
    if (keys['KeyS'] || keys['ArrowDown'])  y += 1;
    if (Math.abs(gamepad.leftX) > 0.1 || Math.abs(gamepad.leftY) > 0.1) {
      x = gamepad.leftX;
      y = gamepad.leftY;
    }
    return { x, y };
  }

  function inputAttack() {
    return keys['KeyJ'] || gamepad.btnX;
  }

  function inputHeavyAttack() {
    return keys['KeyK'] || gamepad.btnY;
  }

  function inputJump() {
    return keys['KeyW'] || keys['ArrowUp'] || gamepad.btnA;
  }

  // ============== 游戏对象 ==============
  let wusong, tiger, tigerAI, last, running = true;

  function restart() {
    const ground = canvas.height * 0.7;
    wusong = new Puppet({ name: 'wusong', x: canvas.width * 0.25, y: ground, hp: 100, facing: 1 });
    tiger  = new Puppet({ name: 'tiger',  x: canvas.width * 0.75, y: ground, hp: 100, facing: -1, scale: 1.4 });
    tigerAI = new TigerAI(tiger);
    last = performance.now();
    running = true;
    document.getElementById('game-over').classList.remove('show');
  }
  restart();

  // ============== 主循环 ==============
  function frame(now) {
    requestAnimationFrame(frame);
    pollGamepad();
    const dt = Math.min(now - last, 50); // 上限 50ms 防卡顿大跳
    last = now;

    if (running) {
      // 玩家输入 → 武松
      const axis = inputAxis();
      wusong.vx = axis.x * 5;
      if (axis.x !== 0) wusong.facing = axis.x > 0 ? 1 : -1;
      if (inputJump() && wusong.y >= canvas.height * 0.7 - 1) {
        wusong.vy = -14;
      }
      if (inputAttack() && !wusong.attacking) wusong.attack(220);
      if (inputHeavyAttack() && !wusong.attacking) wusong.attack(450);

      // AI → 老虎
      tigerAI.update(dt, wusong);

      // 更新物理
      wusong.update(dt);
      tiger.update(dt);

      // 命中检测
      if (wusong.hitTarget(tiger) && !tiger.isDead()) {
        tiger.takeHit(8);
        tiger.vx = wusong.facing * 3;
      }
      if (tiger.hitTarget(wusong) && !wusong.isDead()) {
        wusong.takeHit(5);
        wusong.vx = tiger.facing * 2;
      }

      // 胜负
      if (tiger.isDead() || wusong.isDead()) {
        running = false;
        const result = tiger.isDead() ? '武松胜' : '老虎胜';
        document.getElementById('result-text').textContent = result;
        document.getElementById('game-over').classList.add('show');
      }

      // 边界
      wusong.x = Math.max(50, Math.min(canvas.width - 50, wusong.x));
      tiger.x  = Math.max(50, Math.min(canvas.width - 50, tiger.x));

      // 更新 UI
      document.getElementById('wusong-hp').style.width = (wusong.hp / wusong.maxHp * 100) + '%';
      document.getElementById('tiger-hp').style.width  = (tiger.hp  / tiger.maxHp  * 100) + '%';
    }

    // 渲染
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 幕布
    const ground = canvas.height * 0.7;
    const grad = ctx.createRadialGradient(canvas.width/2, ground - 100, 50, canvas.width/2, ground - 100, canvas.width * 0.6);
    grad.addColorStop(0, 'rgba(245, 166, 35, 0.18)');
    grad.addColorStop(1, 'rgba(245, 166, 35, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 幕布褶皱 (静态)
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    for (let i = 0; i < 8; i++) {
      const x = (canvas.width / 8) * i + (canvas.width / 16);
      ctx.beginPath();
      ctx.moveTo(x - 20, 0);
      ctx.lineTo(x + 20, 0);
      ctx.lineTo(x + 30, ground);
      ctx.lineTo(x - 30, ground);
      ctx.closePath();
      ctx.fill();
    }

    // 地面
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, ground, canvas.width, canvas.height - ground);

    // 灯光闪烁
    if (Math.random() < 0.02) {
      ctx.fillStyle = 'rgba(255, 215, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, ground);
    }

    wusong.render(ctx);
    tiger.render(ctx);
  }
  requestAnimationFrame(frame);
})();
