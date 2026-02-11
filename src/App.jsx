import { useState, useEffect } from 'react';
import { AppShell, Burger, Group, Title, Grid, Container } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { generateCandidates } from './data/generateData';
import { CandidateTable } from './components/CandidateTable';
import { SkillHeatmap } from './components/SkillHeatmap';
import { CandidateCard } from './components/CandidateCard';

export default function App() {
  const [opened, { toggle }] = useDisclosure();
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    const data = generateCandidates(40);
    setCandidates(data);
    setSelectedCandidate(data[0]); // Select top candidate by default
  }, []);

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Title order={3}>♻️ Recycling Manager Selection</Title>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Title order={5} mb="sm">Top Leaderboard</Title>
        <CandidateTable data={candidates} onSelect={setSelectedCandidate} />
      </AppShell.Navbar>

      <AppShell.Main>
        <Container fluid>
          <Grid>
            <Grid.Col span={{ base: 12, md: 6 }}>
               <Title order={4} mb="md">Candidate Details</Title>
               <CandidateCard candidate={selectedCandidate} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
               <Title order={4} mb="md">AI Evaluation Analysis</Title>
               <SkillHeatmap candidate={selectedCandidate} />
            </Grid.Col>
          </Grid>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}