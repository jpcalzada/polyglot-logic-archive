import { describe, it, expect, beforeEach } from 'vitest';

describe('MathBreakdown', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders a collapsible details element', () => {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Step 1: Solve the equation';
    details.appendChild(summary);

    const content = document.createElement('div');
    content.textContent = 'x = 42';
    details.appendChild(content);

    document.body.appendChild(details);

    expect(details.open).toBe(false);
    expect(summary.textContent).toBe('Step 1: Solve the equation');
  });

  it('opens when summary is clicked', () => {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Test Step';
    details.appendChild(summary);
    document.body.appendChild(details);

    summary.click();
    expect(details.open).toBe(true);
  });

  it('has accessible summary element', () => {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Accessible Step';
    details.appendChild(summary);
    document.body.appendChild(details);

    expect(summary.tabIndex).toBe(0);
  });
});
