import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { faqs } from "@/constants";

const FAQ = () => {
  return (
    <div className="py-20 w-full">
      <div className="flex items-center justify-center gap-y-4 flex-col">
        <h2 className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-purple-500 text-4xl font-bold">
          Frequently Asked Questions
        </h2>
        <p className="text-lg font-normal text-muted-foreground">
          Find answers to common questions about our services and process
        </p>
      </div>

      <div className="mt-6 max-w-5xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-md"
            >
              <AccordionTrigger className="text-lg px-4 rounded-md">{faq.question}</AccordionTrigger>
              <AccordionContent className="px-4">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default FAQ;
