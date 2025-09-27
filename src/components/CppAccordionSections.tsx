import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CircleCheck as CheckCircle } from 'lucide-react';
import type { CppSection } from '@/data/cpp-sections';

interface CppAccordionSectionsProps {
  sections: CppSection[];
}

export default function CppAccordionSections({ sections }: CppAccordionSectionsProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {sections.map((section, index) => (
        <AccordionItem key={section.id} value={section.id}>
          <AccordionTrigger className="text-left">
            <div className="flex items-center justify-between w-full mr-4">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium mr-3">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-foreground">{section.title}</div>
                  <div className="text-sm text-muted-foreground">{section.lessons} lessons</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {section.completed && section.completed > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {section.completed}/{section.lessons}
                  </Badge>
                )}
                {section.completed === section.lessons && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="pt-4">
              <p className="text-muted-foreground mb-4">{section.description}</p>
              {section.completed && section.completed > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{Math.round((section.completed / section.lessons) * 100)}%</span>
                  </div>
                  <Progress value={(section.completed / section.lessons) * 100} className="h-2" />
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}