export function useAvatar() {
  const getAvatarUrl = (seed: string) => {
    const encodedSeed = encodeURIComponent(seed);
    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodedSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=ecad80,f2d3b1&hairColor=0e0e0e&hair=long01,long02,long03,long04&eyes=variant26,variant25,variant24&mouth=variant26,variant25,variant24&accessories=glasses,glasses02,glasses03,glasses04,glasses05&accessoriesProbability=30`;
  };

  return {
    getAvatarUrl,
  };
}
