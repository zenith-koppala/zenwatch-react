import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ZenRing from '../ZenRing';

describe('ZenRing', () => {
  it('renders the percentage as text', () => {
    render(<ZenRing pct={87} size="sm" />);
    expect(screen.getByText('87')).toBeInTheDocument();
  });

  it('appends a % sign only in large size', () => {
    render(<ZenRing pct={42} size="lg" />);
    expect(screen.getByText('42%')).toBeInTheDocument();
  });

  it('draws a full ring for 100%', () => {
    const { container } = render(<ZenRing pct={100} size="sm" />);
    const circles = container.querySelectorAll('circle');
    const fillCircle = circles[1]; // first circle is the background track, second is the fill
    // At 100%, dashoffset should be ~0 (the full circumference is drawn).
    // Floating point arithmetic on the circumference may leave a tiny
    // epsilon rather than an exact 0, so check closeness instead of equality.
    const offset = parseFloat(fillCircle?.getAttribute('stroke-dashoffset') ?? 'NaN');
    expect(offset).toBeCloseTo(0, 5);
  });
});
