"use client";

import { Trash2, Mail, Phone, Frown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Contact } from "@/types";

interface ContactListProps {
  contacts: Contact[];
  onDeleteContact: (id: string) => void;
}

function getInitials(name: string) {
  const names = name.split(' ');
  if (names.length > 0 && names[0]) {
    return names[0][0].toUpperCase();
  }
  return name.substring(0, 1).toUpperCase();
}


export function ContactList({ contacts, onDeleteContact }: ContactListProps) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 p-12 text-center mt-8 bg-card/30">
        <Frown className="w-16 h-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-lg font-semibold text-muted-foreground">No Contacts Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">Add a contact using the form to see it here.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {contacts.map((contact, index) => (
        <Card
          key={contact.id}
          className="w-full bg-card/50 backdrop-blur-sm border-primary/10 shadow-lg shadow-primary/5 transition-all duration-300 hover:shadow-primary/20 hover:border-primary/30 hover:scale-[1.02] animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div className="flex items-center space-x-4">
               <Avatar className="h-12 w-12 text-xl">
                <AvatarImage src={contact.avatarUrl} alt={contact.name} />
                <AvatarFallback className="bg-primary/50 font-headline text-foreground">
                  {getInitials(contact.name)}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl font-headline text-primary">{contact.name}</CardTitle>
            </div>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="group">
                  <Trash2 className="h-5 w-5 text-destructive/70 transition-all duration-300 group-hover:text-destructive group-hover:scale-110" />
                  <span className="sr-only">Delete contact</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the contact for {contact.name}.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDeleteContact(contact.id)} className="bg-destructive hover:bg-destructive/90">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardHeader>
          <CardContent className="space-y-3 pt-0 p-4 pl-6 border-t border-white/5">
             <div className="flex items-center space-x-3 text-sm text-muted-foreground group">
              <Mail className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-125 group-hover:text-accent" />
              <a href={`mailto:${contact.email}`} className="hover:underline hover:text-foreground">{contact.email}</a>
            </div>
            <div className="flex items-center space-x-3 text-sm text-muted-foreground group">
              <Phone className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-125 group-hover:text-accent" />
              <a href={`tel:${contact.phone}`} className="hover:underline hover:text-foreground">{contact.phone}</a>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
