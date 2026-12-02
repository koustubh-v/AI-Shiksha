import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NavLink } from './NavLink';

describe('NavLink', () => {
  it('applies activeClassName when route matches', () => {
    render(
      <MemoryRouter initialEntries={['/courses']}>
        <NavLink to="/courses" className="base" activeClassName="active-link">
          Courses
        </NavLink>
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Courses' });
    expect(link).toHaveClass('base');
    expect(link).toHaveClass('active-link');
  });
});
