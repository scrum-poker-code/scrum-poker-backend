export function resolveRoom(room) {
  return {
    id: room._id,
    key: room.key,
    name: room.name,
    members: room.members.map(
      (member) => resolveMember(member)
    ),
  };
}


export function resolveMember(member, allowId?: boolean) {
  return {
    id: allowId && member._id,
    name: member.name,
    score: member.score,
    isHost: member.isHost,
  };
}
