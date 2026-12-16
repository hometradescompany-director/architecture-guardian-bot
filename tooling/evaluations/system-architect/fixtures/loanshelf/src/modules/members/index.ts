// Members module. Owns: members. Emits: nothing.
export interface Member {
  id: string;
  fullName: string;
  phone: string | null;
  email: string;
  joinedOn: string;
}

export interface MemberStore {
  byId(id: string): Promise<Member | null>;
}

export async function requireMember(store: MemberStore, id: string): Promise<Member> {
  const member = await store.byId(id);
  if (!member) throw new Error(`Unknown member ${id}`);
  return member;
}
