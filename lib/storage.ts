"use client";

// ----------------------------
// Types
// ----------------------------
export type Member = {
  id: string;
  realName: string;
  likes: string;
  dislikes: string;
  notes: string;
};

export type Group = {
  id: string;
  name: string;
  desc: string;
  date: string;

  ownerId: string;

  members: Member[];
  assignments: Record<string, string>;

  rules?: {
    budget?: string;
    prohibited?: string;
    style?: string;
    notes?: string;
  };
};

// ----------------------------
// Storage helpers
// ----------------------------
const STORAGE_KEY = "bys-groups";

export function loadGroups(): Record<string, Group> {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

export function saveGroups(groups: Record<string, Group>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
}

// ----------------------------
// Create a new group
// ----------------------------
export function createGroup(name: string, desc: string, date: string) {
  const groups = loadGroups();
  const id = Math.random().toString(36).slice(2, 10);

  const ownerId = getOrCreateUserId();
  localStorage.setItem("bys-current-user", ownerId);

  groups[id] = {
    id,
    name,
    desc,
    date,
    ownerId,
    members: [],
    assignments: {},
    rules: {},
  };

  saveGroups(groups);
  return id;
}

// ----------------------------
// Add a new member
// ----------------------------
export function addMember(
  groupId: string,
  profile: {
    realName: string;
    likes: string;
    dislikes: string;
    notes: string;
  },
  memberId?: string
) {
  const groups = loadGroups();
  const g = groups[groupId];
  if (!g) return;

  const id = memberId || getOrCreateUserId();
  localStorage.setItem("bys-current-member", id);

  const existing = g.members.find((m) => m.id === id);
  if (existing) {
    return id;
  }

  const newMember: Member = {
    id,
    ...profile,
  };

  g.members.push(newMember);
  saveGroups(groups);

  return id;
}

// ----------------------------
// Get a single member
// ----------------------------
export function getMember(groupId: string, memberId: string) {
  return loadGroups()[groupId]?.members?.find((m) => m.id === memberId);
}

// ----------------------------
// Secret Santa matching
// Ensures: no one is assigned themselves
// ----------------------------
export function runMatching(groupId: string) {
  const groups = loadGroups();
  const group = groups[groupId];
  if (!group) return;

  const members = [...group.members];

  if (members.length < 2) {
    alert("Matching requires at least two participants.");
    return;
  }
  const shuffled = [...members].sort(() => Math.random() - 0.5);

  const rotated = [...shuffled];
  rotated.push(rotated.shift()!);

  const assignments: Record<string, string> = {};

  for (let i = 0; i < members.length; i++) {
    const giver = shuffled[i].id;
    const receiver = rotated[i].id;

    assignments[giver] = receiver;
  }

  group.assignments = assignments;
  saveGroups(groups);
  return assignments;
}

// ----------------------------
// Get assignment result for one member
// ----------------------------
export function getAssignment(groupId: string, memberId: string) {
  return loadGroups()[groupId]?.assignments?.[memberId];
}

// ----------------------------
// Update group rules
// ----------------------------
export function updateGroupRules(groupId: string, rules: any) {
  const groups = loadGroups();
  if (!groups[groupId]) return;

  groups[groupId].rules = rules;
  saveGroups(groups);
}

// ----------------------------
// Get group by ID
// ----------------------------
export function getGroup(groupId: string) {
  return loadGroups()[groupId];
}

export function getAllGroups() {
  const raw = localStorage.getItem("bys-groups");
  if (!raw) return [];

  const obj = JSON.parse(raw);

  return Object.values(obj);
}


export function getOrCreateUserId() {
  return "usr_" + Math.random().toString(36).slice(2, 10);
}

// export function getOrCreateUserId() {
//   if (typeof window === "undefined") return null;
//   let uid = localStorage.getItem("bys-user-id");
//   if (!uid) {
//     uid = "usr_" + Math.random().toString(36).slice(2, 10);
//     localStorage.setItem("bys-user-id", uid);
//   }
//   return uid;
// }
