import { Table, Badge, ScrollArea } from '@mantine/core';

export function CandidateTable({ data, onSelect }) {
  const rows = data.slice(0, 10).map((element) => (
    <Table.Tr 
      key={element.id} 
      onClick={() => onSelect(element)} 
      style={{ cursor: 'pointer', '&:hover': { backgroundColor: '#f0f0f0' } }}
    >
      <Table.Td>{element.id}</Table.Td>
      <Table.Td style={{ fontWeight: 500 }}>{element.name}</Table.Td>
      <Table.Td>{element.experience} years</Table.Td>
      <Table.Td>
        <Badge color={element.scores.average >= 90 ? 'green' : element.scores.average >= 80 ? 'blue' : 'yellow'}>
          {element.scores.average}
        </Badge>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <ScrollArea>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Rank</Table.Th>
            <Table.Th>Name</Table.Th>
            <Table.Th>Experience</Table.Th>
            <Table.Th>Avg Score</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </ScrollArea>
  );
}