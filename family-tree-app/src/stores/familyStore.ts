// stores/familyStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Person {
  id: string;
  name: string;
  birthDate?: string;
  gender: 'male' | 'female' | 'other';
  photo?: string;
}

export interface Relationship {
  id: string;
  type: 'parent' | 'child' | 'spouse' | 'sibling';
  from: string; // Person ID
  to: string; // Person ID
}

interface FamilyState {
  people: Person[];
  relationships: Relationship[];
  selectedPerson: Person | null;
  addPerson: (person: Omit<Person, 'id'>) => void;
  updatePerson: (id: string, updates: Partial<Person>) => void;
  removePerson: (id: string) => void;
  addRelationship: (relationship: Omit<Relationship, 'id'>) => void;
  removeRelationship: (id: string) => void;
  setSelectedPerson: (person: Person | null) => void;
  getPerson: (id: string) => Person | undefined;
  getFamilyMembers: (personId: string) => {
    parents: Person[];
    children: Person[];
    spouses: Person[];
    siblings: Person[];
  };
}

export const useFamilyStore = create<FamilyState>()(
  persist(
    (set, get) => ({
      people: [],
      relationships: [],
      selectedPerson: null,

      addPerson: (person) => {
        const newPerson: Person = {
          ...person,
          id: Date.now().toString(),
        };
        set((state) => ({ people: [...state.people, newPerson] }));
      },

      updatePerson: (id, updates) => {
        set((state) => ({
          people: state.people.map((person) =>
            person.id === id ? { ...person, ...updates } : person
          ),
        }));
      },

      removePerson: (id) => {
        set((state) => ({
          people: state.people.filter((person) => person.id !== id),
          relationships: state.relationships.filter(
            (rel) => rel.from !== id && rel.to !== id
          ),
          selectedPerson: state.selectedPerson?.id === id ? null : state.selectedPerson,
        }));
      },

      addRelationship: (relationship) => {
        const newRelationship: Relationship = {
          ...relationship,
          id: Date.now().toString(),
        };
        
        // Check if relationship already exists
        const state = get();
        const exists = state.relationships.some(
          (rel) =>
            rel.from === relationship.from &&
            rel.to === relationship.to &&
            rel.type === relationship.type
        );
        
        if (!exists) {
          set((state) => ({
            relationships: [...state.relationships, newRelationship],
          }));
        }
      },

      removeRelationship: (id) => {
        set((state) => ({
          relationships: state.relationships.filter((rel) => rel.id !== id),
        }));
      },

      setSelectedPerson: (person) => {
        set({ selectedPerson: person });
      },

      getPerson: (id) => {
        return get().people.find((person) => person.id === id);
      },

      getFamilyMembers: (personId) => {
        const state = get();
        const relationships = state.relationships;
        
        const parents = relationships
          .filter((rel) => rel.to === personId && rel.type === 'parent')
          .map((rel) => state.getPerson(rel.from))
          .filter(Boolean) as Person[];

        const children = relationships
          .filter((rel) => rel.from === personId && rel.type === 'parent')
          .map((rel) => state.getPerson(rel.to))
          .filter(Boolean) as Person[];

        const spouses = relationships
          .filter(
            (rel) =>
              (rel.from === personId || rel.to === personId) &&
              rel.type === 'spouse'
          )
          .map((rel) => state.getPerson(rel.from === personId ? rel.to : rel.from))
          .filter(Boolean) as Person[];

        // Siblings are people who share at least one parent
        const siblingIds = new Set<string>();
        parents.forEach((parent) => {
          relationships
            .filter((rel) => rel.from === parent.id && rel.type === 'parent')
            .forEach((rel) => {
              if (rel.to !== personId) {
                siblingIds.add(rel.to);
              }
            });
        });

        const siblings = Array.from(siblingIds)
          .map((id) => state.getPerson(id))
          .filter(Boolean) as Person[];

        return { parents, children, spouses, siblings };
      },
    }),
    {
      name: 'family-storage',
    }
  )
);