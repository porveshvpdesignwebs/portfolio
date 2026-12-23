import { useReducedMotion } from 'framer-motion';

const PALETTE_MAP = {
  bordo: {
    front: 'linear-gradient(135deg, rgba(168, 42, 56, 0.72), rgba(108, 21, 30, 0.85))',
    back: 'linear-gradient(135deg, rgba(75, 14, 22, 0.82), rgba(49, 9, 14, 0.88))',
    right: 'linear-gradient(135deg, rgba(108, 21, 30, 0.78), rgba(49, 9, 14, 0.86))',
    left: 'linear-gradient(135deg, rgba(138, 30, 42, 0.76), rgba(75, 14, 22, 0.84))',
    top: 'linear-gradient(135deg, rgba(245, 218, 191, 0.72), rgba(200, 76, 89, 0.58))',
    bottom: 'rgba(29, 6, 9, 0.9)',
  },
  green: {
    front: 'linear-gradient(135deg, rgba(31, 115, 109, 0.68), rgba(15, 61, 58, 0.84))',
    back: 'linear-gradient(135deg, rgba(7, 31, 29, 0.85), rgba(4, 18, 17, 0.9))',
    right: 'linear-gradient(135deg, rgba(15, 61, 58, 0.78), rgba(7, 31, 29, 0.86))',
    left: 'linear-gradient(135deg, rgba(22, 86, 82, 0.74), rgba(11, 47, 44, 0.84))',
    top: 'linear-gradient(135deg, rgba(245, 218, 191, 0.65), rgba(59, 151, 144, 0.5))',
    bottom: 'rgba(4, 18, 17, 0.9)',
  },
  cream: {
    front: 'linear-gradient(135deg, rgba(251, 243, 234, 0.68), rgba(245, 218, 191, 0.48))',
    back: 'linear-gradient(135deg, rgba(212, 172, 134, 0.5), rgba(184, 143, 105, 0.45))',
    right: 'linear-gradient(135deg, rgba(232, 197, 162, 0.56), rgba(15, 61, 58, 0.28))',
    left: 'linear-gradient(135deg, rgba(245, 218, 191, 0.62), rgba(108, 21, 30, 0.24))',
    top: 'linear-gradient(135deg, rgba(255, 252, 248, 0.82), rgba(245, 218, 191, 0.6))',
    bottom: 'rgba(108, 21, 30, 0.28)',
  },
};

/**
 * Original pure-CSS 3D isometric voxel cube tinted in the Bordo / Green / Cream palette.
 */
export default function VoxelCube({
  size = 56,
  variant = 'green',
  spin = false,
  spinDuration = 22,
  className = '',
  style = {},
}) {
  const prefersReducedMotion = useReducedMotion();
  const colors = PALETTE_MAP[variant] || PALETTE_MAP.green;

  return (
    <div
      aria-hidden="true"
      className={`voxel-scene pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        '--cube-size': `${size}px`,
        ...style,
      }}
    >
      <div
        className={`voxel-cube ${spin && !prefersReducedMotion ? 'animate-cube-spin' : ''}`}
        style={
          spin && !prefersReducedMotion
            ? { animationDuration: `${spinDuration}s` }
            : undefined
        }
      >
        <div className="voxel-face voxel-front" style={{ background: colors.front }} />
        <div className="voxel-face voxel-back" style={{ background: colors.back }} />
        <div className="voxel-face voxel-right" style={{ background: colors.right }} />
        <div className="voxel-face voxel-left" style={{ background: colors.left }} />
        <div className="voxel-face voxel-top" style={{ background: colors.top }} />
        <div className="voxel-face voxel-bottom" style={{ background: colors.bottom }} />
      </div>
    </div>
  );
}
