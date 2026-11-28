import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio', () => {
  render(<App />);
  const nameElements = screen.getAllByText('Keshav Gupta');
  expect(nameElements.length).toBeGreaterThan(0);
});

test('renders Cloudflare Pages edge tools section', () => {
  render(<App />);
  expect(screen.getByText('Braice')).toBeInTheDocument();
  expect(screen.getByText('Charli')).toBeInTheDocument();
  expect(screen.getByText('ChocoPuff')).toBeInTheDocument();
});
