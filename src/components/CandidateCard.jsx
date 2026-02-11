import { Card, Image, Text, Badge, Button, Group } from '@mantine/core';
import { IconShare } from '@tabler/icons-react';

export function CandidateCard({ candidate }) {
  if (!candidate) return null;

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Card.Section>
        <Image
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
          height={100}
          alt="Norway"
        />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{candidate.name}</Text>
        <Badge color="pink" variant="light">Top Candidate</Badge>
      </Group>

      <Text size="sm" c="dimmed">
        {candidate.experience} years of experience in Industrial Recycling.
      </Text>

      <Group gap={5} mt="md">
        {candidate.skills.map((skill, index) => (
          <Badge key={index} variant="outline" size="sm">{skill}</Badge>
        ))}
      </Group>

      <Button 
        fullWidth 
        mt="md" 
        radius="md" 
        leftSection={<IconShare size={14} />}
        onClick={() => alert(`Shared ${candidate.name}'s profile with HR!`)}
      >
        Share Candidate
      </Button>
    </Card>
  );
}