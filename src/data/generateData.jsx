import { faker } from '@faker-js/faker';

export const generateCandidates = (count = 40) => {
  const candidates = [];
  
  for (let i = 0; i < count; i++) {
    // Generate random scores
    const crisis = faker.number.int({ min: 60, max: 98 });
    const sustainability = faker.number.int({ min: 50, max: 95 });
    const motivation = faker.number.int({ min: 65, max: 99 });
    const average = ((crisis + sustainability + motivation) / 3).toFixed(1);

    candidates.push({
      id: i + 1,
      name: faker.person.fullName(),
      experience: faker.number.int({ min: 2, max: 15 }),
      skills: faker.helpers.arrayElements(
        ['Lean Six Sigma', 'ISO 14001', 'Waste Mgmt', 'OSHA Safety', 'Team Leadership', 'Supply Chain'],
        3
      ),
      scores: {
        crisis,
        sustainability,
        motivation,
        average: parseFloat(average)
      },
      avatar: faker.image.avatar(),
      email: faker.internet.email()
    });
  }
  return candidates.sort((a, b) => b.scores.average - a.scores.average); // Pre-sort for leaderboard
};