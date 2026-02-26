import React, { useRef, useEffect, useState } from 'react';
import { useAppStore } from '@/stores/useAppStore';

interface ResizerProps {
  onResize: (width: number) => void;
  isCollapsed?: boolean;
}

const Resizer: React.FC<ResizerProps> = ({ onResize, isCollapsed = false }) => {
  const resizerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !resizerRef.current) return;

      const newWidth = e.clientX;
      onResize(newWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      if (isDragging) {
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };
  }, [isDragging, onResize]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  if (isCollapsed) {
    return null;
  }

  return (
    <div
      ref={resizerRef}
      className="resizer"
      onMouseDown={handleMouseDown}
      style={{
        width: '4px',
        backgroundColor: isDragging ? '#a0a0a0' : '#d0d0d0',
        cursor: 'col-resize',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '2px',
          height: '20px',
          backgroundColor: '#ffffff',
          borderRadius: '1px',
        }}
      />
    </div>
  );
};

export default Resizer;