import { describe, expect, it } from 'vitest';
import { classes } from '@/content/classes';
import { facilities, spaceRental } from '@/content/facilities';
import { instructors } from '@/content/instructors';
import { weeklySchedule } from '@/content/schedule';
import { navItems, siteConfig } from '@/content/site-config';

describe('Static content integrity', () => {
  it('has unique class slugs and instructor slugs', () => {
    const classSlugs = classes.map((item) => item.slug);
    const instructorSlugs = instructors.map((item) => item.slug);

    expect(new Set(classSlugs).size).toBe(classSlugs.length);
    expect(new Set(instructorSlugs).size).toBe(instructorSlugs.length);
  });

  it('only references known classes and instructors in the schedule', () => {
    const classNames = new Set(classes.map((item) => item.name));
    const instructorNames = new Set(instructors.map((item) => item.name));

    for (const day of weeklySchedule) {
      for (const entry of day.entries) {
        expect(classNames.has(entry.className), `Unknown class: ${entry.className}`).toBe(true);
        expect(
          instructorNames.has(entry.instructor),
          `Unknown instructor: ${entry.instructor}`
        ).toBe(true);
      }
    }
  });

  it('has unique navigation paths that start with a slash', () => {
    const paths = navItems.map((item) => item.href);

    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) {
      expect(path.startsWith('/')).toBe(true);
    }
  });

  it('does not contain the old placeholder WhatsApp number', () => {
    expect(JSON.stringify(siteConfig)).not.toContain('628xxxxxxxxxx');
    expect(siteConfig.contact.whatsapp).toBe('');
  });

  it('keeps optional contact channels safe for rendering', () => {
    expect(siteConfig.contact.email).toMatch(/@/);
    expect(siteConfig.contact.address.length).toBeGreaterThan(0);
  });

  it('keeps facility content and space rental informational', () => {
    expect(facilities.length).toBeGreaterThan(0);
    expect(spaceRental.note.toLowerCase()).toContain('bukan sistem penyewaan');
  });
});
