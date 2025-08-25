// components/FamilyTree.tsx
'use client';

import { useFamilyStore } from '../stores/familyStore';
import { User } from 'lucide-react';

export default function FamilyTree() {
  const { people, relationships, selectedPerson, setSelectedPerson } = useFamilyStore();

  if (people.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <User className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-lg font-medium text-gray-900">No family members yet</h3>
        <p className="mt-1 text-gray-500">Get started by adding your first family member.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Family Tree</h2>
      
      <div className="relative overflow-auto max-h-96">
        <div className="p-4 min-w-max">
          {/* Simple tree visualization - in a real app you might use a library like D3.js */}
          <div className="flex flex-col items-center">
            {/* First generation */}
            <div className="flex space-x-8 mb-8">
              {people.filter(person => {
                // Find people without parents (top of the tree)
                const hasParents = relationships.some(rel => 
                  rel.to === person.id && rel.type === 'parent'
                );
                return !hasParents;
              }).map(person => (
                <div key={person.id} className="flex flex-col items-center">
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${selectedPerson?.id === person.id ? 'border-indigo-600' : 'border-gray-300'} cursor-pointer`}
                    onClick={() => setSelectedPerson(person)}
                  >
                    {person.photo ? (
                      <img 
                        src={person.photo} 
                        alt={person.name} 
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-medium">{person.name}</div>
                </div>
              ))}
            </div>

            {/* Connector lines */}
            <div className="h-8 w-0.5 bg-gray-300 mb-8"></div>

            {/* Second generation */}
            <div className="flex space-x-4">
              {people.filter(person => {
                // Find people with parents in the first generation
                const hasParents = relationships.some(rel => 
                  rel.to === person.id && rel.type === 'parent' &&
                  people.some(p => !relationships.some(r => r.to === p.id && r.type === 'parent'))
                );
                return hasParents;
              }).map(person => (
                <div key={person.id} className="flex flex-col items-center">
                  <div 
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-2 ${selectedPerson?.id === person.id ? 'border-indigo-600' : 'border-gray-300'} cursor-pointer`}
                    onClick={() => setSelectedPerson(person)}
                  >
                    {person.photo ? (
                      <img 
                        src={person.photo} 
                        alt={person.name} 
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  <div className="mt-2 text-xs font-medium">{person.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Family members list */}
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4">All Family Members</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {people.map(person => (
            <div 
              key={person.id} 
              className={`p-3 rounded-lg border ${selectedPerson?.id === person.id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'} cursor-pointer flex items-center`}
              onClick={() => setSelectedPerson(person)}
            >
              <div className="flex-shrink-0">
                {person.photo ? (
                  <img 
                    src={person.photo} 
                    alt={person.name} 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                )}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{person.name}</p>
                <p className="text-xs text-gray-500">{person.birthDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}