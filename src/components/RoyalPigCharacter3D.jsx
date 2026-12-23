import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Renders an exact grid of crisp pixel-art SVG rectangles (zero external assets).
 */
function PixelTexture({ rows, className = 'h-full w-full' }) {
  const height = rows.length;
  const width = rows[0]?.length || 1;
  const rects = [];

  for (let y = 0; y < height; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const color = row[x];
      if (!color || color === 'transparent') continue;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={color} />);
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

/**
 * Helper to expand compact ASCII pixel-art matrices into color arrays.
 */
function makeGrid(lines, palette) {
  return lines.map((line) => line.split('').map((ch) => palette[ch] || null));
}

/* ============================================================================
   EXACT PIXEL TEXTURES MATCHING THE UPLOADED ROYAL PIG CHARACTER
   ============================================================================ */
const SKIN = {
  a: '#EBA9B0', // light pink
  b: '#E39AA2', // base pink
  c: '#D48790', // shaded pink
  d: '#C4767F', // darker side pink
  l: '#F4C1C6', // snout highlight
  n: '#6F363B', // nostril dark
  w: '#FFFFFF', // eye white
  k: '#101010', // eye black
};

const HEAD_FRONT = makeGrid(
  [
    'baabaaab',
    'ababaabb',
    'abbababa',
    'kwbabbwk',
    'balbllab',
    'banllnab',
    'bbccccbb',
    'cbbaabbc',
  ],
  SKIN
);

const HEAD_SIDE = makeGrid(
  [
    'cbbaabbc',
    'bcabbacc',
    'abbcabbd',
    'babbcdcc',
    'cbabccbd',
    'dbccbbcc',
    'cdbcabdc',
    'dccbbccd',
  ],
  SKIN
);

const HEAD_TOP = makeGrid(
  [
    'cbbabbbc',
    'bababaab',
    'aabbbaba',
    'babaabba',
    'abbaabab',
    'bbabaaab',
    'ababbbba',
    'cbbcbbbc',
  ],
  SKIN
);

const HEAD_BOTTOM = makeGrid(
  [
    'dccbbccd',
    'cbccccbc',
    'bcbbbccb',
    'cccccccc',
    'bccccccb',
    'dbccccbd',
    'dccbbccd',
    'ddccccdd',
  ],
  SKIN
);

const CROWN_PALETTE = {
  g: '#F0CF16', // bright gold
  h: '#E0BA0B', // main gold
  d: '#B99407', // shaded gold edge
  b: '#2A63EA', // blue gem
  c: '#0C1FD1', // deep royal blue gem
  e: '#78CE2C', // green gem
  r: '#B5192B', // red gem
  p: '#7D22B5', // purple gem
  '.': null,
};

// 9 wide × 4 tall hollow-prong crown strips
const CROWN_FRONT = makeGrid(
  [
    'g.g.g.g.g',
    'hghhhhhgh',
    'hbhchhehh',
    'ddddgdddd',
  ],
  CROWN_PALETTE
);

const CROWN_SIDE = makeGrid(
  [
    'g.g.g.g.g',
    'hhghhhhhh',
    'hbhrhphhh',
    'dddgddddd',
  ],
  CROWN_PALETTE
);

const CROWN_BACK = makeGrid(
  [
    'g.g.g.g.g',
    'hhhhghhhh',
    'hehhbhghr',
    'ddgdddddd',
  ],
  CROWN_PALETTE
);

const COAT_PALETTE = {
  r: '#B80000', // royal crimson
  s: '#9B0000', // shaded red
  t: '#D90808', // bright sash red
  w: '#F3F3F3', // crisp white shirt
  f: '#E0E0E0', // light fur trim
  m: '#B8B8B8', // mid grey fur trim
  g: '#969696', // shadow grey fur trim
  y: '#F9DC1B', // gold buttons
  '.': null,
};

const TORSO_FRONT = makeGrid(
  [
    'rrmwwmrr',
    'rrmwwmrr',
    'rrmwywmr',
    'rrmwwmrr',
    'rrmwywmr',
    'rrmwwmrr',
    'rrmwywmr',
    'rrmwwmfr',
    'srmttmrs',
    'srmttmrs',
    'srfwwfrs',
    'rsrrrrsr',
  ],
  COAT_PALETTE
);

const TORSO_BACK = makeGrid(
  [
    'rsrrrrsr',
    'rrssrrrr',
    'rrrrsrrr',
    'rrsrrsrr',
    'rsrrrrsr',
    'rrrrrrrr',
    'rrssrrsr',
    'rrrrrrrr',
    'ssrrrrss',
    'rrrrrrrr',
    'ffffffff',
    'rsrrrrsr',
  ],
  COAT_PALETTE
);

const TORSO_SIDE = makeGrid(
  [
    'srrs',
    'rssr',
    'srrs',
    'ssrs',
    'rsrs',
    'srrs',
    'rssr',
    'srrs',
    'srss',
    'rssr',
    'gmmf',
    'ssrs',
  ],
  COAT_PALETTE
);

const ARM_PALETTE = {
  r: '#B80000',
  s: '#960000',
  d: '#7B0000',
  f: '#E6E6E6',
  m: '#BFBFBF',
  g: '#9E9E9E',
  a: '#EBA9B0',
  b: '#DF959E',
  c: '#CE818B',
};

const ARM_FACE = makeGrid(
  [
    'rrrr',
    'rsrr',
    'rrsr',
    'rsrr',
    'dsrd',
    'rsrs',
    'rrsr',
    'gmfm',
    'fmgf',
    'aaba',
    'babc',
    'cbba',
  ],
  ARM_PALETTE
);

const ARM_TOP = makeGrid(
  [
    'rrsr',
    'rssr',
    'srrr',
    'rrrs',
  ],
  ARM_PALETTE
);

const ARM_BOTTOM = makeGrid(
  [
    'abbc',
    'baab',
    'bcca',
    'abcb',
  ],
  ARM_PALETTE
);

const LEG_PALETTE = {
  r: '#A60000',
  s: '#860000',
  l: '#9A9A9A', // light check grey
  m: '#6E6E6E', // mid grey
  d: '#4A4A4A', // dark trouser grey
  e: '#373737', // shadow grey
  u: '#232323', // boot cuff
  k: '#090909', // black boot
};

const LEG_FACE = makeGrid(
  [
    'rsrr',
    'dldl',
    'ldld',
    'dmlm',
    'lmld',
    'dddd',
    'dded',
    'edde',
    'uuuu',
    'kkkk',
    'kkkk',
    'kkkk',
  ],
  LEG_PALETTE
);

const LEG_BOTTOM = makeGrid(
  [
    'kkkk',
    'kkkk',
    'kkkk',
    'kkkk',
  ],
  LEG_PALETTE
);

/**
 * Reusable pure CSS 3D textured box (supports double-sided transparent crown strips).
 */
function Box3D({
  width,
  height,
  depth,
  textures = {},
  doubleSided = false,
  className = '',
  style = {},
}) {
  const faceClass = doubleSided ? 'mc-box-face-double' : 'mc-box-face';
  const halfW = width / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  return (
    <div
      className={`relative ${className}`}
      style={{
        width,
        height,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {textures.front && (
        <div
          className={faceClass}
          style={{
            width,
            height,
            transform: `translateZ(${halfD}px)`,
          }}
        >
          <PixelTexture rows={textures.front} />
        </div>
      )}
      {textures.back && (
        <div
          className={faceClass}
          style={{
            width,
            height,
            transform: `rotateY(180deg) translateZ(${halfD}px)`,
          }}
        >
          <PixelTexture rows={textures.back} />
        </div>
      )}
      {textures.right && (
        <div
          className={faceClass}
          style={{
            width: depth,
            height,
            left: halfW - halfD,
            transform: `rotateY(90deg) translateZ(${halfW}px)`,
          }}
        >
          <PixelTexture rows={textures.right} />
        </div>
      )}
      {textures.left && (
        <div
          className={faceClass}
          style={{
            width: depth,
            height,
            left: halfW - halfD,
            transform: `rotateY(-90deg) translateZ(${halfW}px)`,
          }}
        >
          <PixelTexture rows={textures.left} />
        </div>
      )}
      {textures.top && (
        <div
          className={faceClass}
          style={{
            width,
            height: depth,
            top: halfH - halfD,
            transform: `rotateX(90deg) translateZ(${halfH}px)`,
          }}
        >
          <PixelTexture rows={textures.top} />
        </div>
      )}
      {textures.bottom && (
        <div
          className={faceClass}
          style={{
            width,
            height: depth,
            top: halfH - halfD,
            transform: `rotateX(-90deg) translateZ(${halfH}px)`,
          }}
        >
          <PixelTexture rows={textures.bottom} />
        </div>
      )}
    </div>
  );
}

/**
 * Full 3D CSS voxel royal pig character matching the uploaded reference texture,
 * complete with a raised 3D jeweled crown and smooth friendly waving animation.
 */
export default function RoyalPigCharacter3D() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorTilt, setCursorTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setCursorTilt({
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 38).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setCursorTilt({ rx: 0, ry: 0 });
  };

  // Scale unit: 1 model pixel = 8px (total height ≈ 256px)
  const u = 8;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="img"
      aria-label="3D voxel royal pig character wearing a jeweled gold crown and crimson coat, waving hello"
      className="mc-stage relative flex h-[300px] w-full items-center justify-center sm:h-[330px]"
    >
      {/* Interactive cursor tilt wrapper */}
      <div
        className="relative flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: prefersReducedMotion
            ? 'rotateX(-8deg) rotateY(24deg)'
            : `rotateX(${cursorTilt.rx}deg) rotateY(${cursorTilt.ry}deg)`,
        }}
      >
        {/* Main 3D character rig with smooth idle breath & sway */}
        <div
          className="mc-character-rig"
          style={{
            width: 16 * u,
            height: 32 * u,
            ...(prefersReducedMotion
              ? { animation: 'none', transform: 'rotateX(-8deg) rotateY(24deg)' }
              : {}),
          }}
        >
          {/* HEAD + RAISED 3D CROWN */}
          <div
            className="mc-head-bob absolute"
            style={{
              left: 4 * u,
              top: 0,
              width: 8 * u,
              height: 8 * u,
              ...(prefersReducedMotion ? { animation: 'none' } : {}),
            }}
          >
            <Box3D
              width={8 * u}
              height={8 * u}
              depth={8 * u}
              textures={{
                front: HEAD_FRONT,
                back: HEAD_SIDE,
                left: HEAD_SIDE,
                right: HEAD_SIDE,
                top: HEAD_TOP,
                bottom: HEAD_BOTTOM,
              }}
            />

            {/* Outer 3D Jeweled Crown wrapping around the head */}
            <div
              className="absolute"
              style={{
                left: -0.5 * u,
                top: -1.3 * u,
                width: 9 * u,
                height: 4 * u,
                transformStyle: 'preserve-3d',
              }}
            >
              <Box3D
                width={9 * u}
                height={4 * u}
                depth={9 * u}
                doubleSided
                textures={{
                  front: CROWN_FRONT,
                  back: CROWN_BACK,
                  left: CROWN_SIDE,
                  right: CROWN_SIDE,
                }}
              />
            </div>
          </div>

          {/* TORSO */}
          <div
            className="absolute"
            style={{
              left: 4 * u,
              top: 8 * u,
              width: 8 * u,
              height: 12 * u,
              transformStyle: 'preserve-3d',
            }}
          >
            <Box3D
              width={8 * u}
              height={12 * u}
              depth={4 * u}
              textures={{
                front: TORSO_FRONT,
                back: TORSO_BACK,
                left: TORSO_SIDE,
                right: TORSO_SIDE,
              }}
            />
          </div>

          {/* WAVING ARM (viewer's left side) */}
          <div
            className="mc-arm-wave absolute"
            style={{
              left: 0,
              top: 8 * u,
              width: 4 * u,
              height: 12 * u,
              ...(prefersReducedMotion
                ? { animation: 'none', transform: 'rotateZ(142deg) rotateX(-14deg)' }
                : {}),
            }}
          >
            <Box3D
              width={4 * u}
              height={12 * u}
              depth={4 * u}
              textures={{
                front: ARM_FACE,
                back: ARM_FACE,
                left: ARM_FACE,
                right: ARM_FACE,
                top: ARM_TOP,
                bottom: ARM_BOTTOM,
              }}
            />
          </div>

          {/* RIGHT ARM (viewer's right side) */}
          <div
            className="mc-arm-idle absolute"
            style={{
              left: 12 * u,
              top: 8 * u,
              width: 4 * u,
              height: 12 * u,
              ...(prefersReducedMotion ? { animation: 'none' } : {}),
            }}
          >
            <Box3D
              width={4 * u}
              height={12 * u}
              depth={4 * u}
              textures={{
                front: ARM_FACE,
                back: ARM_FACE,
                left: ARM_FACE,
                right: ARM_FACE,
                top: ARM_TOP,
                bottom: ARM_BOTTOM,
              }}
            />
          </div>

          {/* LEFT LEG */}
          <div
            className="mc-leg-left absolute"
            style={{
              left: 4 * u,
              top: 20 * u,
              width: 4 * u,
              height: 12 * u,
              ...(prefersReducedMotion ? { animation: 'none' } : {}),
            }}
          >
            <Box3D
              width={4 * u}
              height={12 * u}
              depth={4 * u}
              textures={{
                front: LEG_FACE,
                back: LEG_FACE,
                left: LEG_FACE,
                right: LEG_FACE,
                bottom: LEG_BOTTOM,
              }}
            />
          </div>

          {/* RIGHT LEG */}
          <div
            className="mc-leg-right absolute"
            style={{
              left: 8 * u,
              top: 20 * u,
              width: 4 * u,
              height: 12 * u,
              ...(prefersReducedMotion ? { animation: 'none' } : {}),
            }}
          >
            <Box3D
              width={4 * u}
              height={12 * u}
              depth={4 * u}
              textures={{
                front: LEG_FACE,
                back: LEG_FACE,
                left: LEG_FACE,
                right: LEG_FACE,
                bottom: LEG_BOTTOM,
              }}
            />
          </div>
        </div>
      </div>

      {/* Soft grounded shadow beneath boots */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 h-5 w-36 rounded-full bg-black/50 blur-lg"
      />
    </div>
  );
}
