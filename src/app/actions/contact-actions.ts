'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, deleteDoc, serverTimestamp, query, orderBy, where, getDoc } from 'firebase/firestore';
import type { Contact } from '@/types';

type NewContact = Omit<Contact, 'id' | 'avatarUrl'>;

export async function addContact(contact: NewContact): Promise<Contact> {
  // Check for existing contact with the same email as a fallback
  const q = query(collection(db, 'contacts'), where('email', '==', contact.email));
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    throw new Error('A contact with this email address already exists.');
  }

  const gold = "ffd700";
  const silver = "c0c0c0";

  // Determine avatar color based on the length of the email for variety
  const avatarColor = contact.email.length % 2 === 0 ? gold : silver;
  
  const avatarUrl = `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(
    contact.name
  )}&backgroundColor=${avatarColor}&chars=1`;

  const newContactData = { 
    ...contact, 
    avatarUrl,
    createdAt: serverTimestamp() 
  };

  const docRef = await addDoc(collection(db, 'contacts'), newContactData);
  
  // Fetch the newly created document to get all fields, including the server-generated timestamp
  const newDoc = await getDoc(docRef);
  const newContactWithTimestamp = {
    id: newDoc.id,
    ...newDoc.data()
  } as Contact;
  
  return newContactWithTimestamp;
}

export async function getContacts(): Promise<Contact[]> {
  const contactsCollection = collection(db, 'contacts');
  const q = query(contactsCollection, orderBy('createdAt', 'desc'));
  const contactSnapshot = await getDocs(q);
  
  const contactList = contactSnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      avatarUrl: data.avatarUrl
    };
  }) as Contact[];

  return contactList;
}

export async function deleteContact(id: string): Promise<void> {
  await deleteDoc(doc(db, 'contacts', id));
}
