import { Handle, Position } from 'reactflow';

const defaultPositions = {
  target: Position.Left,
  source: Position.Right,
};

export const NodeHandle = ({ id, type, position, style }) => (
  <Handle
    id={id}
    type={type}
    position={position ?? defaultPositions[type]}
    style={style}
  />
);
