import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, Text } from '@mantine/core';

export function SkillHeatmap({ candidate }) {
  if (!candidate) return <Text c="dimmed">Select a candidate to view performance.</Text>;

  const data = [
    { name: 'Crisis Mgmt', score: candidate.scores.crisis, fill: '#ef4444' },
    { name: 'Sustainability', score: candidate.scores.sustainability, fill: '#22c55e' },
    { name: 'Motivation', score: candidate.scores.motivation, fill: '#3b82f6' },
  ];

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Text size="lg" fw={700} mb="md">Performance Heatmap: {candidate.name}</Text>
      <div style={{ height: 300, width: '100%' }}>
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis type="category" dataKey="name" width={100} />
            <Tooltip />
            <Bar dataKey="score" radius={[0, 10, 10, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}