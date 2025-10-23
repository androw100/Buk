import { Target } from './Target';

export function createTarget() {
  const height = Math.floor(Math.random() * 10) + 1; // 1 to 10
  const speed = Math.floor(Math.random() * 201) + 200; // 100 to 800
  const direction = Math.floor(Math.random() * 101) + 100; // 100 to 200
  const distance = 100;
  const target_type = 'A';

  return new Target({
    id: crypto.randomUUID(), // generate a unique ID
    H: height,
    S: speed,
    A3: direction,
    Ц: target_type,
    Д: distance,
    time: Date.now(),
  });
}
