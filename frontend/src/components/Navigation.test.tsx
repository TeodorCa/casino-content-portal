import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Navigation from './Navigation';

describe('Navigation Component', () => {
  test('renders navigation buttons', () => {
    const mockOnSectionChange = jest.fn();
    
    render(
      <Navigation 
        activeSection="games" 
        onSectionChange={mockOnSectionChange} 
      />
    );
    
    expect(screen.getByText('Casino Games')).toBeInTheDocument();
    expect(screen.getByText('Promotions')).toBeInTheDocument();
    expect(screen.getByText('News')).toBeInTheDocument();
  });
  
  test('calls onSectionChange when button is clicked', () => {
    const mockOnSectionChange = jest.fn();
    
    render(
      <Navigation 
        activeSection="games" 
        onSectionChange={mockOnSectionChange} 
      />
    );
    
    fireEvent.click(screen.getByText('Promotions'));
    expect(mockOnSectionChange).toHaveBeenCalledWith('promotions');
  });
});