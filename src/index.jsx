import React from 'react';
import { createRoot } from 'react-dom/client';
import TrafficLight from './App';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(<TrafficLight />);