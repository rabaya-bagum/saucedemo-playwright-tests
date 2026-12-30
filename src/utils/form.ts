import { expect, type Locator } from '@playwright/test';

/**
 * Fills fields and makes sure the values stay. The site occasionally loses input
 * typed just after a page appears, cause unknown (OBS-11). A field that never keeps its value still
 * fails here after 10 seconds, so real defects are not hidden.
 */
export async function fillFields(...fields: [field: Locator, value: string][]) {
  await expect(async () => {
    for (const [field, value] of fields) await field.fill(value);
    for (const [field, value] of fields) await expect(field).toHaveValue(value, { timeout: 500 });
  }).toPass({ timeout: 10_000 });
}
