"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Contact } from "@/types";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().regex(/^\d{10}$/, {
    message: "Phone number must be exactly 10 digits.",
  }),
});

type ContactFormValues = z.infer<typeof formSchema>;

interface ContactFormProps {
  onAddContact: (contact: Omit<Contact, "id" | "avatarUrl">) => Promise<boolean>;
}

export function ContactForm({ onAddContact }: ContactFormProps) {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    const success = await onAddContact(values);
    if (success) {
      form.reset();
    }
  }

  return (
    <Card className="w-full bg-card/50 backdrop-blur-sm border-primary/10 shadow-2xl shadow-primary/5">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary via-foreground/80 to-accent">Add New Contact</CardTitle>
        <CardDescription>Enter the details to create a new entry in your contact book.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Alex Drake" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="e.g. alex.drake@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="e.g. 1234567890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-accent to-primary text-primary-foreground hover:from-accent/90 hover:to-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/20"
              size="lg"
              disabled={form.formState.isSubmitting}
            >
              <PlusCircle className="mr-2 h-5 w-5" />
              {form.formState.isSubmitting ? "Adding..." : "Add Contact"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
