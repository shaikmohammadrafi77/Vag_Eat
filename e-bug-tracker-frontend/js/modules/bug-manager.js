import { BUG_STATUSES } from '../utils/constants.js';

export class BugManager {
  constructor() {
    this.bugs = [];
  }

  setBugs(bugs) {
    this.bugs = Array.isArray(bugs) ? bugs : [];
  }

  addBug(bug) {
    this.bugs = [bug, ...this.bugs];
  }

  updateBug(updated) {
    this.bugs = this.bugs.map(b => (b.id === updated.id ? updated : b));
  }

  deleteBug(id) {
    this.bugs = this.bugs.filter(b => b.id !== id);
  }

  byStatus(status) {
    if (!BUG_STATUSES.includes(status)) return [];
    return this.bugs.filter(b => b.status === status);
  }
}
