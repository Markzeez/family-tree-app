// app/page.tsx
'use client';

import { useState } from 'react';
import FamilyTree from "../component/FamilyTree";
import PersonForm from '../component/PersonForm';
import RelationshipManager from '../component/RelationShipManger';
import { useFamilyStore } from '../stores/familyStore';
import { Plus, Users, Link } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('tree');
  const { selectedPerson } = useFamilyStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-indigo-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Family Tree Builder</h1>
          <p className="mt-2 text-indigo-100">Create and visualize your family relationships</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={`flex items-center px-4 py-2 font-medium ${
              activeTab === 'tree' 
                ? 'text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('tree')}
          >
            <Users className="mr-2 h-5 w-5" />
            Family Tree
          </button>
          <button
            className={`flex items-center px-4 py-2 font-medium ${
              activeTab === 'add' 
                ? 'text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('add')}
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Person
          </button>
          <button
            className={`flex items-center px-4 py-2 font-medium ${
              activeTab === 'relationships' 
                ? 'text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            } ${!selectedPerson ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => setActiveTab('relationships')}
            disabled={!selectedPerson}
          >
            <Link className="mr-2 h-5 w-5" />
            Manage Relationships
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {activeTab === 'add' && <PersonForm />}
            {activeTab === 'relationships' && selectedPerson && <RelationshipManager />}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <FamilyTree />
          </div>
        </div>
      </main>
    </div>
  );
}