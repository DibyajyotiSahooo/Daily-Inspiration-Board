import React from 'react';
import { seededColorsForDate } from '../utils/colors';

export default function GradientShell({ children }) {
  // still calculate colors if you want to use them later
  const { c1, c2 } = seededColorsForDate(new Date());

  return (
    <div className="min-h-screen py-10 bg-transparent">
      {children}
    </div>
  );
}
