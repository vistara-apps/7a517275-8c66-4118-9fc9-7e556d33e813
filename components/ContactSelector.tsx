'use client';

import { Users, Plus, Check } from 'lucide-react';
import { useState } from 'react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

interface ContactSelectorProps {
  variant?: 'default';
  contacts?: Contact[];
  selectedContacts?: string[];
  onSelectionChange?: (contactIds: string[]) => void;
}

export function ContactSelector({ 
  variant = 'default',
  contacts = [],
  selectedContacts = [],
  onSelectionChange
}: ContactSelectorProps) {
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '', email: '' });

  const sampleContacts: Contact[] = [
    { id: '1', name: 'Emergency Contact', phone: '+1 (555) 123-4567', email: 'emergency@example.com' },
    { id: '2', name: 'Legal Aid', phone: '+1 (555) 987-6543', email: 'legal@example.com' },
    { id: '3', name: 'Family Member', phone: '+1 (555) 456-7890' }
  ];

  const allContacts = contacts.length > 0 ? contacts : sampleContacts;

  const toggleContact = (contactId: string) => {
    const newSelection = selectedContacts.includes(contactId)
      ? selectedContacts.filter(id => id !== contactId)
      : [...selectedContacts, contactId];
    
    onSelectionChange?.(newSelection);
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      // In a real app, this would save to the backend
      console.log('Adding contact:', newContact);
      setNewContact({ name: '', phone: '', email: '' });
      setIsAddingContact(false);
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Trusted Contacts</h3>
            <p className="text-sm text-white text-opacity-70">
              {selectedContacts.length} selected
            </p>
          </div>
        </div>
        
        <button
          onClick={() => setIsAddingContact(!isAddingContact)}
          className="p-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-200"
        >
          <Plus className="h-4 w-4 text-white" />
        </button>
      </div>

      {isAddingContact && (
        <div className="mb-4 p-4 bg-white bg-opacity-10 rounded-lg space-y-3">
          <input
            type="text"
            placeholder="Contact name"
            value={newContact.name}
            onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
            className="w-full px-3 py-2 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="tel"
            placeholder="Phone number"
            value={newContact.phone}
            onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
            className="w-full px-3 py-2 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleAddContact}
              className="btn-primary flex-1"
            >
              Add Contact
            </button>
            <button
              onClick={() => setIsAddingContact(false)}
              className="btn-secondary px-4"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {allContacts.map((contact) => (
          <div
            key={contact.id}
            onClick={() => toggleContact(contact.id)}
            className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
              selectedContacts.includes(contact.id)
                ? 'bg-purple-500 bg-opacity-20 border-purple-400'
                : 'bg-white bg-opacity-10 border-white border-opacity-30 hover:bg-opacity-15'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-white">{contact.name}</div>
                <div className="text-sm text-white text-opacity-70">{contact.phone}</div>
                {contact.email && (
                  <div className="text-xs text-white text-opacity-60">{contact.email}</div>
                )}
              </div>
              {selectedContacts.includes(contact.id) && (
                <Check className="h-5 w-5 text-purple-400" />
              )}
            </div>
          </div>
        ))}
      </div>

      {allContacts.length === 0 && (
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-white text-opacity-40 mx-auto mb-3" />
          <p className="text-white text-opacity-60">No contacts added yet</p>
          <p className="text-sm text-white text-opacity-40">Add trusted contacts for emergency sharing</p>
        </div>
      )}
    </div>
  );
}
