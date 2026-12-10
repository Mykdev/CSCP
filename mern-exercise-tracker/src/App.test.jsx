import { expect, test, vi } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios');

test('renders exercises returned by the API', async () => {
  axios.get.mockResolvedValue({
    data: [{
      _id: 'exercise-id',
      username: 'test-user',
      description: 'Morning walk',
      duration: 30,
      date: '2026-12-10T00:00:00.000Z',
    }],
  });

  render(<App />);

  expect(await screen.findByText('Morning walk')).toBeInTheDocument();
});
