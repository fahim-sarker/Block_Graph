## Block Graph

A simple React application that allows users to create and manipulate a tree of
draggable nodes. Each node can spawn child nodes via a "+" button, and
parent-child relationships are visualized with dashed connecting lines. Nodes
can be dragged around the screen, and lines update dynamically. Features

Random Initial Placement: The root node starts at a random position on the
screen. Dynamic Node Creation: Click the "+" button on any node to add a child
node at a random position. Drag and Drop: Click and drag nodes to reposition
them. Boundaries are clamped to the viewport. Visual Connections: Dashed black
lines connect each child node to its parent, updating in real-time as nodes
move. Node Labeling: Each node displays its unique ID and the "+" button below
it. Responsive Design: Uses Tailwind CSS for styling; works on full-screen
viewport.

## Tech Stack

React: Core framework (hooks like useState, useEffect, useCallback, useRef for
state and drag logic). Tailwind CSS: For styling (pink-themed blocks and
background). SVG: For rendering dashed connection lines. No external state
management libraries (pure React state).
