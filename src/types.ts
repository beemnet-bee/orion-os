export interface PlanetData {
  id: string;
  name: string;
  description: string;
  textureUrl: string;
  color: string;
  rotationSpeed: number;
  stats: {
    rotationTime: string;
    revolutionTime: string;
    radius: string;
    averageTemp: string;
  };
}
