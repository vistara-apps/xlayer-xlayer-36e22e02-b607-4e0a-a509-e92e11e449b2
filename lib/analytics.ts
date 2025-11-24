import { UserBehavior } from './types';

class AnalyticsTracker {
  private static instance: AnalyticsTracker;
  private sessionStart: number = Date.now();
  private currentPage: string = 'dashboard';
  private pageStartTime: number = Date.now();
  private behaviors: UserBehavior[] = [];

  private constructor() {
    if (typeof window !== 'undefined') {
      this.loadBehaviors();
    }
  }

  static getInstance(): AnalyticsTracker {
    if (!AnalyticsTracker.instance) {
      AnalyticsTracker.instance = new AnalyticsTracker();
    }
    return AnalyticsTracker.instance;
  }

  private loadBehaviors(): void {
    try {
      const stored = localStorage.getItem('app_behaviors');
      if (stored) {
        this.behaviors = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load behaviors:', error);
    }
  }

  private saveBehaviors(): void {
    try {
      localStorage.setItem('app_behaviors', JSON.stringify(this.behaviors.slice(-100)));
    } catch (error) {
      console.error('Failed to save behaviors:', error);
    }
  }

  trackPageView(page: string): void {
    const now = Date.now();
    const duration = now - this.pageStartTime;

    if (this.currentPage) {
      this.behaviors.push({
        timestamp: this.pageStartTime,
        action: 'page_view',
        page: this.currentPage,
        duration,
      });
    }

    this.currentPage = page;
    this.pageStartTime = now;
    this.saveBehaviors();
  }

  trackAction(action: string, metadata?: Record<string, any>): void {
    this.behaviors.push({
      timestamp: Date.now(),
      action,
      page: this.currentPage,
      duration: 0,
    });
    this.saveBehaviors();

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', action, metadata);
    }
  }

  getSessionDuration(): number {
    return Date.now() - this.sessionStart;
  }

  getBehaviors(): UserBehavior[] {
    return this.behaviors;
  }

  getPageViews(): Map<string, number> {
    const pageViews = new Map<string, number>();
    this.behaviors
      .filter(b => b.action === 'page_view')
      .forEach(b => {
        pageViews.set(b.page, (pageViews.get(b.page) || 0) + 1);
      });
    return pageViews;
  }

  getAverageTimeOnPage(): Map<string, number> {
    const pageTimes = new Map<string, { total: number; count: number }>();
    this.behaviors
      .filter(b => b.action === 'page_view' && b.duration > 0)
      .forEach(b => {
        const current = pageTimes.get(b.page) || { total: 0, count: 0 };
        pageTimes.set(b.page, {
          total: current.total + b.duration,
          count: current.count + 1,
        });
      });

    const averages = new Map<string, number>();
    pageTimes.forEach((value, key) => {
      averages.set(key, value.total / value.count);
    });
    return averages;
  }

  clearData(): void {
    this.behaviors = [];
    this.saveBehaviors();
  }
}

export const analytics = typeof window !== 'undefined' ? AnalyticsTracker.getInstance() : null;
