import * as T from "three";
// Shared spatial motif. Allocate only on approach to the second act.
export function build(scene: T.Scene) {
  const knot = new T.Mesh(
    new T.TorusKnotGeometry(1.46, 0.42, 96, 9, 2, 3),
    new T.MeshBasicMaterial({
      color: 0xa3b8a0,
      wireframe: true,
      transparent: true,
      depthWrite: false,
    }),
  );
  const well = new T.PlaneGeometry(19, 19, 47, 47);
  const v = well.attributes.position;
  for (let i = 0; i < v.count; i++)
    v.setZ(i, -2.65 / Math.sqrt(0.46 + v.getX(i) ** 2 + v.getY(i) ** 2));
  const sheet = new T.Mesh(
    well,
    new T.MeshBasicMaterial({
      color: 0x7bceff,
      wireframe: true,
      transparent: true,
      depthWrite: false,
    }),
  );
  const rings = [0xc86171, 0x74967c, 0xa5ddf2].map(
    (color) =>
      new T.Mesh(
        new T.TorusGeometry(1.13, 0.006, 8, 112),
        new T.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.66,
          transparent: true,
        }),
      ),
  );
  for (const ring of rings) {
    const gem = new T.Mesh(new T.SphereGeometry(0.038, 12, 10), ring.material);
    gem.position.x = 1.13;
    ring.add(gem);
  }
  scene.add(knot, sheet, ...rings);
  const weight = (p: number, k: number) => Math.max(0, 1 - Math.abs(p - k));
  return {
    update(p: number, t: number, a: number) {
      const x = a > 0.95 ? a * 1.03 : 0;
      knot.visible = p < 3;
      knot.material.opacity = (a < 1 ? 0.026 : 0.046) * weight(p, 2);
      knot.position.set(x, -0.1, -0.7);
      knot.rotation.set(t * 0.14, p * 2.8, t * 0.11);
      sheet.visible = p > 2 && p < 4;
      sheet.material.opacity = 0.088 * weight(p, 3);
      sheet.position.set(x, 1.52, -1.7);
      sheet.rotation.set(-1.06, 0.14, t * 0.035 + p * 0.7);
      rings.forEach((ring, i) => {
        ring.visible = p > 3;
        ring.material.opacity = Math.min(1, weight(p, 4) * 1.5);
        ring.position.set(x, a > 0.95 ? 0.1 : 1.28, 0);
        ring.children[0].position.set(
          1.13 * Math.cos(t * 0.45 + i * 2),
          1.13 * Math.sin(t * 0.45 + i * 2),
          0,
        );
        ring.rotation.set(
          0.77 + t * 0.18 + i * 0.94,
          i * 1.05 + t * 0.12,
          (p - 3) * 3 + i,
        );
        ring.scale.setScalar((a > 0.95 ? 1.05 : 0.64) + (4 - p) * 1.86);
      });
    },
    dispose() {
      rings.forEach((r) => (r.children[0] as T.Mesh).geometry.dispose());
      for (const mesh of [knot, sheet, ...rings]) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
    },
  };
}
