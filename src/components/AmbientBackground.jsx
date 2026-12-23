import VoxelCube from './VoxelCube';

/**
 * Fixed atmospheric backdrop built strictly around Bordo (#6C151E),
 * Green (#0F3D3A), and Cream (#F5DABF) with subtle floating 3D CSS cubes.
 */
export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Animated gradient orbs — Bordo, Green, and soft Cream sheen */}
      <div
        className="absolute -left-28 -top-24 h-[520px] w-[520px] rounded-full opacity-60 blur-[110px] animate-drift-a dark:opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(108, 21, 30, 0.85) 0%, rgba(108, 21, 30, 0.28) 52%, transparent 74%)',
        }}
      />
      <div
        className="absolute -right-24 top-[14%] h-[560px] w-[560px] rounded-full opacity-45 blur-[120px] animate-drift-b dark:opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(15, 61, 58, 0.92) 0%, rgba(15, 61, 58, 0.34) 55%, transparent 76%)',
        }}
      />
      <div
        className="absolute bottom-[-140px] left-[28%] h-[500px] w-[500px] rounded-full opacity-35 blur-[120px] animate-drift-c dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 218, 191, 0.82) 0%, rgba(108, 21, 30, 0.22) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute bottom-[8%] right-[-80px] h-[420px] w-[420px] rounded-full opacity-35 blur-[115px] animate-drift-a dark:opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(108, 21, 30, 0.72) 0%, rgba(15, 61, 58, 0.2) 58%, transparent 78%)',
        }}
      />

      {/* Subtle Minecraft-inspired voxel blueprint grid & dot grain */}
      <div className="voxel-grid absolute inset-0 opacity-75" />
      <div className="ambient-grain absolute inset-0 opacity-40" />

      {/* Subtle ambient floating voxel cubes */}
      <div className="absolute left-[4%] top-[24%] hidden opacity-40 animate-float-slow lg:block dark:opacity-55">
        <VoxelCube size={34} variant="bordo" spin spinDuration={28} />
      </div>
      <div className="absolute bottom-[18%] left-[7%] hidden opacity-35 animate-float-medium md:block dark:opacity-45">
        <VoxelCube size={28} variant="green" spin spinDuration={24} />
      </div>
      <div className="absolute right-[5%] top-[56%] hidden opacity-35 animate-float-slow lg:block dark:opacity-45">
        <VoxelCube size={38} variant="cream" spin spinDuration={32} />
      </div>
      <div className="absolute bottom-[10%] right-[12%] hidden opacity-35 animate-float-medium xl:block dark:opacity-50">
        <VoxelCube size={26} variant="bordo" spin spinDuration={26} />
      </div>

      {/* Soft top vignette for crisp readability */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, transparent 0%, rgba(4, 18, 17, 0.22) 100%)',
        }}
      />
    </div>
  );
}
