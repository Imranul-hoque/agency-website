"use client";

import { Mail, MapIcon, MapPin, Phone, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import React, { useState } from "react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChage = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-20 bg-slate-950 w-full">
      <div className="px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="col-span-1 flex flex-col space-y-2">
          <div className="rounded-md p-4 w-full space-y-3 border border-dashed border-pink-300">
            <div className="rounded-md size-12 flex items-center justify-center bg-linear-to-r from-pink-500 to-purple-500">
              <Mail className="size-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Email Us:</h2>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">
                  For general inquiries:
                </p>
                <p className="text-sm text-purple-500">hello@zentro.com</p>
              </div>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">For Support:</p>
                <p className="text-sm text-purple-500">support@zentro.com</p>
              </div>
            </div>
          </div>
          <div className="rounded-md p-4 w-full space-y-3 border border-dashed border-pink-300">
            <div className="rounded-md size-12 flex items-center justify-center bg-linear-to-r from-pink-500 to-purple-500">
              <Phone className="size-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Call Us:</h2>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">Us Office:</p>
                <p className="text-sm text-purple-500">+1 (555) 123-4567</p>
              </div>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">Uk Office:</p>
                <p className="text-sm text-purple-500">+44 20 7123 4567</p>
              </div>
            </div>
          </div>
          <div className="rounded-md p-4 w-full space-y-3 border border-dashed border-pink-300">
            <div className="rounded-md size-12 flex items-center justify-center bg-linear-to-r from-pink-500 to-purple-500">
              <MapPin className="size-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Visit Us:</h2>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">Main Office:</p>
                <p className="text-sm text-purple-500">
                  123 Creative Street <br /> Design City, DC 12345 <br /> United
                  States
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-2">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                Send Us a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24
                hours.
              </CardDescription>
              <CardContent className="p-0 mt-4">
                <form className="space-y-8">
                  <div className="gap-4 grid grid-cols-1 lg:grid-cols-2">
                    <div className="space-y-4">
                      <Label>Your Name*</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={handleChage}
                        type="text"
                        placeholder="e.g. 'Jhon Doe'"
                        className="bg-slate-950 border border-dashed border-pink-200 py-5 focus-visible:ring-1"
                      />
                    </div>
                    <div className="space-y-4">
                      <Label>Your Email*</Label>
                      <Input
                        id="email"
                        value={formData.email}
                        onChange={handleChage}
                        type="email"
                        placeholder="e.g. 'example@gmail.com'"
                        className="bg-slate-950 border border-dashed border-pink-200 py-5 focus-visible:ring-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label>Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={handleChage}
                      type="text"
                      placeholder="e.g. 'Jhon Doe'"
                      className="bg-slate-950 border border-dashed border-pink-200 py-5 focus-visible:ring-1"
                    />
                  </div>

                  <div className="space-y-4">
                     <Label>
                        Message*
                     </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={handleChage}
                      required
                      rows={6}
                      className="bg-slate-950 border border-dashed border-pink-200 py-5 focus-visible:ring-1"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto bg-pink-500 hover:opacity-90"
                  >
                    Send Message
                    <Send className="ml-2" size={18} />
                  </Button>
                </form>
              </CardContent>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
