// components/RelationshipManager.tsx
'use client';

import { useState } from 'react';
import { useFamilyStore, Person } from '../stores/familyStore';
import { Link, UserPlus, UserMinus } from 'lucide-react';

export default function RelationshipManager() {
  const { 
    selectedPerson, 
    people, 
    relationships, 
    addRelationship, 
    removeRelationship,
    getFamilyMembers,
    setSelectedPerson 
  } = useFamilyStore();
  
  const [relationshipType, setRelationshipType] = useState<'parent' | 'child' | 'spouse' | 'sibling'>('spouse');
  const [selectedRelative, setSelectedRelative] = useState<string>('');

  if (!selectedPerson) return null;

  const familyMembers = getFamilyMembers(selectedPerson.id);
  const availablePeople = people.filter(
    person => person.id !== selectedPerson.id && 
    !Object.values(familyMembers).flat().some(member => member.id === person.id)
  );

  const handleAddRelationship = () => {
    if (!selectedRelative) return;
    
    addRelationship({
      type: relationshipType,
      from: selectedPerson.id,
      to: selectedRelative,
    });
    
    setSelectedRelative('');
  };

  const handleRemoveRelationship = (relativeId: string, type: string) => {
    const relationship = relationships.find(
      rel => 
        ((rel.from === selectedPerson.id && rel.to === relativeId) || 
         (rel.from === relativeId && rel.to === selectedPerson.id)) &&
        rel.type === type
    );
    
    if (relationship) {
      removeRelationship(relationship.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Link className="mr-2 h-5 w-5" />
        Relationships for {selectedPerson.name}
      </h2>

      <div className="mb-6">
        <h3 className="text-md font-medium mb-2">Add Relationship</h3>
        <div className="flex gap-2 mb-4">
          <select
            value={relationshipType}
            onChange={(e) => setRelationshipType(e.target.value as any)}
            className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
          >
            <option value="spouse">Spouse/Partner</option>
            <option value="parent">Parent</option>
            <option value="child">Child</option>
            <option value="sibling">Sibling</option>
          </select>
          
          <select
            value={selectedRelative}
            onChange={(e) => setSelectedRelative(e.target.value)}
            className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
          >
            <option value="">Select Person</option>
            {availablePeople.map(person => (
              <option key={person.id} value={person.id}>{person.name}</option>
            ))}
          </select>
          
          <button
            onClick={handleAddRelationship}
            disabled={!selectedRelative}
            className="bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <UserPlus className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(familyMembers).map(([relationshipType, members]) => (
          members.length > 0 && (
            <div key={relationshipType}>
              <h3 className="text-md font-medium capitalize mb-2">{relationshipType}</h3>
              <ul className="space-y-2">
                {members.map(person => (
                  <li key={person.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-md">
                    <span>{person.name}</span>
                    <button
                      onClick={() => handleRemoveRelationship(person.id, relationshipType)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <UserMinus className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        ))}
      </div>
    </div>
  );
}