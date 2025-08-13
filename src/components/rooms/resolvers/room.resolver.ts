export function resolveRoom(room) {
  return {
    id: room._id,
    key: room.key,
    name: room.name,
    members: room.members.map(
      (member) => resolveMember(member.user, member.name, member.score)
    ),
  };
}


export function resolveMember(user, name = null, score = null) {
  return {
    id: user._id,
    name: name ?? user.name,
    score: score,
  };
}
