import { PlanetData } from './types';

export const planets: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    description: 'Mercury is the smallest planet in the Solar System and the closest to the Sun. Its surface is heavily cratered and similar in appearance to the Earth\'s Moon, indicating that it has been geologically inactive for billions of years.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mercurymap.jpg',
    color: '#a8a8aa',
    rotationSpeed: 0.001,
    stats: {
      rotationTime: '58.6 Days',
      revolutionTime: '88 Days',
      radius: '2,439.7 km',
      averageTemp: '167 °C'
    }
  },
  {
    id: 'venus',
    name: 'Venus',
    description: 'Venus is the second planet from the Sun. It is a terrestrial planet and is sometimes called Earth\'s "sister planet" because of their similar size, mass, proximity to the Sun, and bulk composition. It has a dense atmosphere.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/venusmap.jpg',
    color: '#debf83',
    rotationSpeed: 0.0008,
    stats: {
      rotationTime: '243 Days',
      revolutionTime: '225 Days',
      radius: '6,051.8 km',
      averageTemp: '464 °C'
    }
  },
  {
    id: 'earth',
    name: 'Earth',
    description: 'Our home planet is the third planet from the Sun, and the only place we know of so far that’s inhabited by living things. It\'s an ocean planet, with water covering 70% of its surface.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthmap1k.jpg',
    color: '#3b82f6',
    rotationSpeed: 0.002,
    stats: {
      rotationTime: '23.9 Hours',
      revolutionTime: '365.2 Days',
      radius: '6,371 km',
      averageTemp: '15 °C'
    }
  },
  {
    id: 'mars',
    name: 'Mars',
    description: 'Mars is the fourth planet from the Sun – a dusty, cold, desert world with a very thin atmosphere. Mars is also a dynamic planet with seasons, polar ice caps, canyons, extinct volcanoes, and evidence that it was even more active in the past.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/marsmap1k.jpg',
    color: '#e27b58',
    rotationSpeed: 0.0018,
    stats: {
      rotationTime: '24.6 Hours',
      revolutionTime: '687 Days',
      radius: '3,389 km',
      averageTemp: '-65 °C'
    }
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    description: 'Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass more than two and a half times that of all the other planets in the Solar System combined.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/jupitermap.jpg',
    color: '#d39c7e',
    rotationSpeed: 0.005,
    stats: {
      rotationTime: '9.9 Hours',
      revolutionTime: '12 Years',
      radius: '69,911 km',
      averageTemp: '-110 °C'
    }
  },
  {
    id: 'saturn',
    name: 'Saturn',
    description: 'Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius of about nine and a half times that of Earth. It is famously known for its prominent ring system.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnmap.jpg',
    color: '#ead6b8',
    rotationSpeed: 0.0045,
    stats: {
      rotationTime: '10.7 Hours',
      revolutionTime: '29.5 Years',
      radius: '58,232 km',
      averageTemp: '-140 °C'
    }
  },
  {
    id: 'uranus',
    name: 'Uranus',
    description: 'Uranus is the seventh planet from the Sun. Its name is a reference to the Greek god of the sky, Uranus. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/uranusmap.jpg',
    color: '#7ec8e3',
    rotationSpeed: 0.003,
    stats: {
      rotationTime: '17.2 Hours',
      revolutionTime: '84 Years',
      radius: '25,362 km',
      averageTemp: '-195 °C'
    }
  },
  {
    id: 'neptune',
    name: 'Neptune',
    description: 'Neptune is the eighth and farthest-known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet.',
    textureUrl: 'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/neptunemap.jpg',
    color: '#2b65ec',
    rotationSpeed: 0.0032,
    stats: {
      rotationTime: '16.1 Hours',
      revolutionTime: '165 Years',
      radius: '24,622 km',
      averageTemp: '-200 °C'
    }
  }
];
