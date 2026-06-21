# DSA Visualizer

An interactive visualization tool for learning Data Structure and Algorithms (DSA). This application provides real-time visualization of various sorting algorithms with detailed metrics.

## Features

- **5 Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort
- **Real-time Visualization**: Watch algorithms sort arrays step-by-step
- **Interactive Controls**: Adjust array size and sorting speed
- **Performance Metrics**: Track comparisons, swaps, and time complexity
- **Dark Theme UI**: Modern, easy-on-the-eyes interface
- **Color-coded States**: Visual indicators for comparing, swapping, and sorted elements

## Algorithms Included

| Algorithm | Average | Best | Worst | Space |
|-----------|---------|------|-------|-------|
| Bubble Sort | O(n²) | O(n) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n²) | O(n) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

cd dsa-visualizer

pm install

### Development


pm run dev

### Build for Production


pm run build

## Usage

1. **Select an Algorithm**: Click on any algorithm tab
2. **Adjust Parameters**: Use sliders to change array size (10-100) and speed
3. **Start Sorting**: Click the SORT button
4. **Stop**: Click STOP to interrupt

## Project Structure

src/DSAVisualizer.jsx - Main visualizer component
src/App.jsx - App component
package.json - Dependencies

## Technologies Used

- React, Vite, JavaScript ES6+, CSS

## Created By

Devendra Singh - B.Tech CS 2026
