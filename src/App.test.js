import React from 'react';
import { render } from '@testing-library/react';
import TrafficLight from './App';

test('renders traffic light without crashing', () => {
  render(<TrafficLight />);
});