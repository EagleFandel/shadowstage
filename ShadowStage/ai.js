// ai.js — 老虎状态机
// 状态: WANDER (走) → POUNCE (扑) → RECOVER (恢复) → WANDER
// 来源 wiki: concepts/shadow-puppet-anatomy (老虎 "一扑、二剪、三掀、四翻")

class TigerAI {
  constructor(tiger) {
    this.tiger = tiger;
    this.state = 'WANDER';
    this.stateTimer = 0;
    this.targetX = tiger.x;
    this.nextDecisionAt = 1000; // 1s 后首次决策
  }

  update(dt, wusong) {
    this.stateTimer += dt;
    this.tiger.vx = 0;

    if (this.nextDecisionAt > 0) {
      this.nextDecisionAt -= dt;
    }

    switch (this.state) {
      case 'WANDER':
        // 缓慢向武松靠近
        const dir = wusong.x > this.tiger.x ? 1 : -1;
        this.tiger.facing = -dir; // 老虎面向武松
        this.tiger.vx = dir * 1.2;

        // 距离够近就扑
        const dist = Math.abs(wusong.x - this.tiger.x);
        if (dist < 200 && this.nextDecisionAt <= 0) {
          this.transition('POUNCE');
        }
        break;

      case 'POUNCE':
        // 快速冲向武松
        const pDir = wusong.x > this.tiger.x ? 1 : -1;
        this.tiger.facing = -pDir;
        this.tiger.vx = pDir * 6;
        this.tiger.vy = -8; // 扑起

        if (this.stateTimer > 400) {
          this.transition('RECOVER');
        }
        break;

      case 'RECOVER':
        // 短暂迟滞
        if (this.stateTimer > 600) {
          this.transition('WANDER');
          this.nextDecisionAt = 800 + Math.random() * 600; // 0.8-1.4s 后再决定
        }
        break;
    }
  }

  transition(newState) {
    this.state = newState;
    this.stateTimer = 0;
    if (newState === 'POUNCE') {
      this.tiger.attack(400);
    }
  }
}
