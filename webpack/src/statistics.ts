export interface StatsInfo {
  name: string;
  version: number;
}

export function createStats(name: string, version: number): StatsInfo {
  return { name, version };
}

console.log(createStats('webpack-app', 1));