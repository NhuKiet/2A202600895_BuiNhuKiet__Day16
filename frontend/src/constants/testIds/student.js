// Test IDs for the student dashboard feature.
// Keys camelCase, values kebab-case `student-<element>`.

export const STUDENT = {
  // Header
  logoLink: 'student-logo-link',
  userAvatar: 'student-user-avatar',
  userName: 'student-user-name',
  userRole: 'student-user-role',
  logoutButton: 'student-logout-button',

  // Hero
  heroBanner: 'student-hero-banner',
  heroHeadline: 'student-hero-headline',
  heroSubtitle: 'student-hero-subtitle',
  heroProgressRing: 'student-hero-progress-ring',
  heroProgressPercent: 'student-hero-progress-percent',
  heroProgressLabel: 'student-hero-progress-label',
  heroProgressCount: 'student-hero-progress-count',

  // Stat cards
  statAssigned: 'student-stat-assigned',
  statAssignedValue: 'student-stat-assigned-value',
  statCompleted: 'student-stat-completed',
  statCompletedValue: 'student-stat-completed-value',
  statInProgress: 'student-stat-inprogress',
  statInProgressValue: 'student-stat-inprogress-value',

  // Activities section
  activitiesSection: 'student-activities-section',
  activitiesTitle: 'student-activities-title',
  activitiesCount: 'student-activities-count',
  activitiesGrid: 'student-activities-grid',

  // Per-card (suffix with index)
  activityCard: (id) => `student-activity-card-${id}`,
  activityClassBadge: (id) => `student-activity-class-${id}`,
  activityStatusPill: (id) => `student-activity-status-${id}`,
  activityTitle: (id) => `student-activity-title-${id}`,
  activityTeacher: (id) => `student-activity-teacher-${id}`,
  activitySkill: (id) => `student-activity-skill-${id}`,
  activityProgressBar: (id) => `student-activity-progress-${id}`,
  activityProgressLabel: (id) => `student-activity-progress-label-${id}`,
  activityAction: (id) => `student-activity-action-${id}`,
};
