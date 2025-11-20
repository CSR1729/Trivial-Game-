import React from 'react';
import { Category } from './types';

export const CATEGORIES = [
  { id: Category.MOVIES, label: 'Movies', icon: '🎬', color: 'bg-purple-600' },
  { id: Category.GEOGRAPHY, label: 'Geography', icon: '🌍', color: 'bg-green-600' },
  { id: Category.HISTORY, label: 'History', icon: '📜', color: 'bg-yellow-600' },
  { id: Category.SCIENCE, label: 'Science', icon: '🧪', color: 'bg-blue-600' },
  { id: Category.POP_CULTURE, label: 'Pop Culture', icon: '✨', color: 'bg-pink-600' },
  { id: Category.MIXED, label: 'Mixed Mode', icon: '🎲', color: 'bg-indigo-600' },
];

export const MAX_PLAYERS = 20; // Soft limit for UI
export const WINNING_SCORE = 15; // Optional target

// Simple icons as SVGs
// Using React.createElement because this file is .ts, not .tsx
export const Icons = {
  Plus: () => React.createElement(
    "svg", 
    { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
    React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" })
  ),
  Trash: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("polyline", { points: "3 6 5 6 21 6" }),
    React.createElement("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ),
  Check: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("polyline", { points: "20 6 9 17 4 12" })
  ),
  X: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ),
  Bulb: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2 1.5-3.5A6 6 0 0 0 6 8c0 1 .5 2.5 1.5 3.5.8.8 1.3 1.5 1.5 2.5" }),
    React.createElement("path", { d: "M9 18h6" }),
    React.createElement("path", { d: "M10 22h4" })
  ),
  Trophy: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }),
    React.createElement("path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }),
    React.createElement("path", { d: "M4 22h16" }),
    React.createElement("path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }),
    React.createElement("path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }),
    React.createElement("path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" })
  ),
  Users: () => React.createElement(
    "svg",
    { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
    React.createElement("circle", { cx: "9", cy: "7", r: "4" }),
    React.createElement("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
    React.createElement("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
  )
};