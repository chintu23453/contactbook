"use client";

import { useState, useEffect } from "react";
import { ContactForm } from "@/components/contact-form";
import { ContactList } from "@/components/contact-list";
import type { Contact } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { addContact, getContacts, deleteContact as deleteContactAction } from "@/app/actions/contact-actions";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const fetchContacts = async () => {
      try {
        const fetchedContacts = await getContacts();
        setContacts(fetchedContacts);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load contacts. Please refresh the page.",
          variant: "destructive",
        });
      }
    };
    fetchContacts();
  }, [toast]);

  const handleAddContact = async (contact: Omit<Contact, "id" | "avatarUrl">) => {
     if (contacts.some((c) => c.email === contact.email)) {
      toast({
        title: "Error",
        description: "A contact with this email address already exists.",
        variant: "destructive",
      });
      return false;
    }

    try {
      const newContact = await addContact(contact);
      setContacts((prevContacts) => [newContact, ...prevContacts]);
      toast({
        title: "Contact Added",
        description: `${contact.name} has been successfully added.`,
      });
      return true;
    } catch (error) {
       const errorMessage = error instanceof Error ? error.message : "Failed to add contact. Please try again.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
      return false;
    }
  };

  const handleDeleteContact = async (id: string) => {
    try {
      await deleteContactAction(id);
      setContacts((prevContacts) =>
        prevContacts.filter((contact) => contact.id !== id)
      );
       toast({
        title: "Contact Deleted",
        description: `The contact has been successfully deleted.`,
      });
    } catch (error) {
       toast({
        title: "Error",
        description: "Failed to delete contact. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-body relative overflow-hidden">
       <div
        className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"
      >
        <div
          className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"
        ></div>
      </div>
      
      <div className="container mx-auto p-4 sm:p-6 md:p-8 relative z-10">
        <header className="text-center my-16">
          <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tight text-primary">
            Contact Book
          </h1>
          <p className="mt-4 text-lg text-primary max-w-2xl mx-auto">
            A beautifully crafted, premium experience for managing your personal and professional connections.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="lg:pr-8">
            <ContactForm onAddContact={handleAddContact} />
          </div>
          
          <div>
            <h2 className="text-3xl font-bold mb-6 font-headline text-primary">Your Contacts</h2>
            {isClient ? (
              <ContactList contacts={contacts} onDeleteContact={handleDeleteContact} />
            ) : (
              <div className="space-y-4">
                <div className="h-40 w-full bg-card/50 rounded-lg animate-pulse"></div>
                <div className="h-40 w-full bg-card/50 rounded-lg animate-pulse"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
