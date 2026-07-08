
// ================================================================
// 💾 نظام الحفظ التلقائي المتقدم - سَما الكبرى
// ================================================================

const fs = require('fs');
const path = require('path');
const cron = require('node-cron');

const SAVE_PATH = path.join(__dirname, '../backups');
if (!fs.existsSync(SAVE_PATH)) fs.mkdirSync(SAVE_PATH, { recursive: true });

class AutoSave {
  constructor() {
    this.checkpoints = [];
    this.lastSave = null;
    this.isSaving = false;
    this.data = { users: [], orders: [], products: [], services: [], conversations: [], payments: [], subscriptions: [], stats: {}, timestamp: null };
  }

  loadCheckpoints() {
    try { this.checkpoints = fs.readdirSync(SAVE_PATH).filter(f => f.endsWith('.json')).sort(); } catch (e) { this.checkpoints = []; }
    return this.checkpoints;
  }

  async fullSave() {
    if (this.isSaving) return;
    this.isSaving = true;
    try {
      this.data.timestamp = new Date().toISOString();
      const filename = `checkpoint-${Date.now()}.json`;
      fs.writeFileSync(path.join(SAVE_PATH, filename), JSON.stringify(this.data, null, 2));
      this.lastSave = new Date();
      this.checkpoints.push(filename);
      if (this.checkpoints.length > 100) {
        const old = this.checkpoints.shift();
        fs.unlinkSync(path.join(SAVE_PATH, old));
      }
      console.log(`💾 حفظ: ${filename}`);
      this.isSaving = false;
      return true;
    } catch (e) {
      console.error('❌ فشل الحفظ:', e);
      this.isSaving = false;
      return false;
    }
  }

  async restoreLatest() {
    this.loadCheckpoints();
    if (this.checkpoints.length === 0) return false;
    const latest = this.checkpoints[this.checkpoints.length - 1];
    const data = JSON.parse(fs.readFileSync(path.join(SAVE_PATH, latest), 'utf8'));
    this.data = data;
    console.log(`🔄 استعادة: ${latest}`);
    return true;
  }

  start() {
    console.log('🔄 تشغيل الحفظ التلقائي...');
    this.loadCheckpoints();
    cron.schedule('*/5 * * * *', async () => await this.fullSave());
    process.on('SIGINT', async () => { await this.fullSave(); process.exit(0); });
    process.on('SIGTERM', async () => { await this.fullSave(); process.exit(0); });
    setTimeout(async () => await this.restoreLatest(), 2000);
    console.log('✅ الحفظ التلقائي يعمل (كل 5 دقائق)');
  }
}

const autoSave = new AutoSave();
if (process.argv.includes('restore')) { autoSave.restoreLatest(); } else { autoSave.start(); }
module.exports = autoSave;
