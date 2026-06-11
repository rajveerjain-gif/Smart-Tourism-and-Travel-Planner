import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App';
import { DestinationCard } from './components/DestinationCard';

test('Unit Test 1: Presenter DestinationCard component correctly renders input props layout targets', () => {
  const dummyDestination = { id: 99, title: 'Kerala Hills', region: 'South India', price: 5000, rating: 4.8, snippet: 'Test snippet details.', avatar: '🌴' };
  render(<DestinationCard place={dummyDestination} onAddTrigger={() => {}} isSelected={false} />);
  
  expect(screen.getByText('Kerala Hills')).toBeInTheDocument();
  expect(screen.getByText('₹5000')).toBeInTheDocument();
  expect(screen.getByText('⭐ 4.8')).toBeInTheDocument();
});

test('Unit Test 2: UI actions adhere strictly to layout button style maps', () => {
  const dummyDestination = { id: 99, title: 'Kerala Hills', region: 'South India', price: 5000, rating: 4.8, snippet: 'Test snippet details.', avatar: '🌴' };
  render(<DestinationCard place={dummyDestination} onAddTrigger={() => {}} isSelected={false} />);
  
  const designButtonElement = screen.getByRole('button', { name: /Add to Plan/i });
  expect(designButtonElement).toHaveStyle({ backgroundColor: '#2b6cb0' });
});

test('Integration Test: Direct single-page routing flows and validates multi-module state mutations smoothly', () => {
  render(<App />);
  
  const gridNavigationLink = screen.getByText('Explore Hub');
  fireEvent.click(gridNavigationLink);
  
  const mapActionButtons = screen.getAllByRole('button', { name: /Add to Plan/i });
  fireEvent.click(mapActionButtons[0]);
  
  const textCounterPillIndicator = screen.getByText(/1 Places/i);
  expect(textCounterPillIndicator).toBeInTheDocument();
});