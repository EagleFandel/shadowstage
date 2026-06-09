// puppet.js — ShadowStage 皮影骨骼系统
// 来源 wiki: concepts/shadow-puppet-anatomy
// v0.1 简化版: 5 个关键关节 (头、躯干、左臂、右臂、双腿)，而非 11 个完整部件

class Puppet {
  constructor(opts) {
    this.x = opts.x || 0;
    this.y = opts.y || 0;
    this.vx = 0;
    this.vy = 0;
    this.facing = opts.facing || 1; // 1 = 右, -1 = 左
    this.hp = opts.hp || 100;
    this.maxHp = opts.hp || 100;
    this.name = opts.name || 'puppet';
    this.scale = opts.scale || 1;
    this.attacking = false;
    this.attackTimer = 0;
    this.facingPose = 0; // -1..1 微抖动 (呼吸)
    this.hitFlash = 0;
    // 5 个核心关节的本地坐标 (相对中心点)
    this.joints = {
      head:    { x: 0,   y: -110, rot: 0 },
      torso:   { x: 0,   y:  -50, rot: 0 },
      leftArm: { x: -25, y:  -80, rot: 0 },
      rightArm:{ x:  25, y:  -80, rot: 0 },
      legs:    { x: 0,   y:   20, rot: 0 }
    };
  }

  takeHit(dmg) {
    this.hp = Math.max(0, this.hp - dmg);
    this.hitFlash = 1.0; // 0..1 衰减
    return this.hp === 0;
  }

  isDead() { return this.hp <= 0; }

  // 计算每个关节的世界坐标 (考虑 facing + 微动)
  getWorldJoints() {
    const f = this.facing;
    const breath = Math.sin(Date.now() / 400) * 2;
    return {
      head: {
        x: this.x + this.joints.head.x * f,
        y: this.y + this.joints.head.y + breath,
      },
      torso: {
        x: this.x + this.joints.torso.x * f,
        y: this.y + this.joints.torso.y,
      },
      leftShoulder: {
        x: this.x + this.joints.leftArm.x * f,
        y: this.y + this.joints.leftArm.y,
      },
      leftHand: {
        x: this.x + (this.joints.leftArm.x - 5) * f,
        y: this.y + this.joints.leftArm.y + 40 + (this.attacking && this.facing === 1 ? -20 : 0),
      },
      rightShoulder: {
        x: this.x + this.joints.rightArm.x * f,
        y: this.y + this.joints.rightArm.y,
      },
      rightHand: {
        x: this.x + (this.joints.rightArm.x + 5) * f,
        y: this.y + this.joints.rightArm.y + 40,
      },
      legs: {
        x: this.x + this.joints.legs.x * f,
        y: this.y + this.joints.legs.y,
      }
    };
  }

  render(ctx) {
    const j = this.getWorldJoints();
    const fill = this.hitFlash > 0 ? `rgba(255, 255, 255, ${this.hitFlash})` : '#0A0A0A';
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - 0.05);

    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = fill;
    ctx.lineWidth = 8 * this.scale;
    ctx.lineCap = 'round';

    // 躯干 (椭圆)
    ctx.beginPath();
    ctx.ellipse(j.torso.x, j.torso.y, 18, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // 头 (圆)
    ctx.beginPath();
    ctx.arc(j.head.x, j.head.y, 20, 0, Math.PI * 2);
    ctx.fill();

    // 左臂
    ctx.beginPath();
    ctx.moveTo(j.torso.x - 15 * this.facing, j.torso.y - 10);
    ctx.lineTo(j.leftShoulder.x, j.leftShoulder.y);
    ctx.lineTo(j.leftHand.x, j.leftHand.y);
    ctx.stroke();

    // 右臂
    ctx.beginPath();
    ctx.moveTo(j.torso.x + 15 * this.facing, j.torso.y - 10);
    ctx.lineTo(j.rightShoulder.x, j.rightShoulder.y);
    ctx.lineTo(j.rightHand.x, j.rightHand.y);
    ctx.stroke();

    // 双腿 (从躯干底部到地面)
    const legLen = 80 * this.scale;
    ctx.beginPath();
    ctx.moveTo(j.torso.x, j.torso.y + 60);
    ctx.lineTo(j.torso.x - 15 * this.facing, j.legs.y + legLen);
    ctx.moveTo(j.torso.x, j.torso.y + 60);
    ctx.lineTo(j.torso.x + 15 * this.facing, j.legs.y + legLen);
    ctx.stroke();

    // 武器 (武松有哨棒，老虎无)
    if (this.name === 'wusong') {
      ctx.beginPath();
      ctx.moveTo(j.rightHand.x, j.rightHand.y);
      const stickX = j.rightHand.x + 50 * this.facing;
      const stickY = j.rightHand.y - 30;
      ctx.lineTo(stickX, stickY);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#8B6914';
      ctx.stroke();
      // 重置
      ctx.lineWidth = 8 * this.scale;
      ctx.strokeStyle = fill;
    }

    // 受击白闪 - 蒙版
    if (this.attacking && this.attackTimer > 0) {
      ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
      ctx.beginPath();
      const hx = j.rightHand.x + 30 * this.facing;
      ctx.arc(hx, j.rightHand.y, 50, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  update(dt) {
    // 重力
    this.vy += 0.6;
    this.x += this.vx;
    this.y += this.vy;
    // 地面
    const ground = 400;
    if (this.y > ground) {
      this.y = ground;
      this.vy = 0;
    }
    // 攻击计时
    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.attacking = false;
        this.attackTimer = 0;
      }
    }
  }

  attack(duration = 200) {
    this.attacking = true;
    this.attackTimer = duration;
  }

  // 攻击命中检测: 检查 hand 是否在目标范围内
  hitTarget(target) {
    if (!this.attacking || this.attackTimer < 100) return false; // 攻击早期不命中
    const j = this.getWorldJoints();
    const hx = j.rightHand.x + 30 * this.facing;
    const hy = j.rightHand.y;
    const dx = hx - target.x;
    const dy = hy - target.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    // 距离 < 80 + 面对方向正确
    if (dist < 80 && this.facing !== target.facing) {
      return true;
    }
    return false;
  }
}
