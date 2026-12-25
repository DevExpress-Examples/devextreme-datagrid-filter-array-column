import { render, screen } from '@testing-library/react';
import App from './App.tsx';

test('renders local and remote data tabs', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dx-widget')).toBeInTheDocument();
  expect(screen.getAllByText('Local Data')[0]).toBeInTheDocument();
  expect(screen.getAllByText('Remote Data')[0]).toBeInTheDocument();
});
