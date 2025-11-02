import React, { useState, useEffect, useCallback, useRef } from 'react';

function App() {
  const [nodes, setNodes] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [draggingId, setDraggingId] = useState(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const initialX = Math.random() * (window.innerWidth - 128);
    const initialY = Math.random() * (window.innerHeight - 128);
    setNodes([{ id: 0, x: initialX, y: initialY, parentId: null }]);
  }, []);

  const addChild = useCallback(
    (parentId) => {
      const newX = Math.random() * (window.innerWidth - 128);
      const newY = Math.random() * (window.innerHeight - 128);
      const newNodeId = nextId;
      setNodes((prevNodes) => [
        ...prevNodes,
        { id: newNodeId, x: newX, y: newY, parentId },
      ]);
      setNextId((prev) => prev + 1);
    },
    [nextId]
  );

  const startDrag = useCallback((e, id) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setDraggingId(id);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (draggingId === null) return;
      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;
      const clampedX = Math.max(0, Math.min(window.innerWidth - 128, newX));
      const clampedY = Math.max(0, Math.min(window.innerHeight - 128, newY));
      setNodes((prevNodes) =>
        prevNodes.map((node) =>
          node.id === draggingId ? { ...node, x: clampedX, y: clampedY } : node
        )
      );
    },
    [draggingId]
  );

  const stopDrag = useCallback(() => {
    setDraggingId(null);
  }, []);

  useEffect(() => {
    if (draggingId !== null) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', stopDrag);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', stopDrag);
      };
    }
  }, [draggingId, handleMouseMove, stopDrag]);

  const connections = nodes
    .filter((node) => node.parentId !== null)
    .map((child) => {
      const parent = nodes.find((node) => node.id === child.parentId);
      if (!parent) return null;
      const blockWidth = 128;
      const blockHeight = 128;
      const parentCenterX = parent.x + blockWidth / 2;
      const parentCenterY = parent.y + blockHeight / 2;
      const childCenterX = child.x + blockWidth / 2;
      const childCenterY = child.y + blockHeight / 2;
      return {
        x1: parentCenterX,
        y1: parentCenterY,
        x2: childCenterX,
        y2: childCenterY,
      };
    })
    .filter(Boolean);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-pink-100">
      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute z-10 bg-pink-500 w-32 h-32 flex flex-col items-center justify-center cursor-move select-none rounded-lg shadow-lg text-white font-bold"
          style={{ left: `${node.x}px`, top: `${node.y}px` }}
          onMouseDown={(e) => startDrag(e, node.id)}
        >
          <div className="text-4xl mb-2">{node.id}</div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addChild(node.id);
            }}
            className="text-3xl hover:text-gray-200"
          >
            +
          </button>
        </div>
      ))}

      {/* connecting lines */}
      <svg
        className="absolute inset-0 pointer-events-none w-full h-full"
        style={{ zIndex: 0 }}
      >
        {connections.map((conn, index) => (
          <line
            key={index}
            x1={conn.x1}
            y1={conn.y1}
            x2={conn.x2}
            y2={conn.y2}
            stroke="black"
            strokeDasharray="5,5"
            strokeWidth="2"
            style={{ transition: 'x1 0.1s, y1 0.1s, x2 0.1s, y2 0.1s' }}
          />
        ))}
      </svg>
    </div>
  );
}

export default App;
