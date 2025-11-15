import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, User } from "lucide-react";

interface VisitorsListProps {
  visitors: number[];
}

const VisitorsList = ({ visitors }: VisitorsListProps) => {
  return (
    <Card className="shadow-lg animate-in fade-in slide-in-from-left duration-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Users className="w-5 h-5 text-primary" />
          قائمة الزوار
        </CardTitle>
      </CardHeader>
      <CardContent>
        {visitors.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">لا يوجد زوار بعد</p>
        ) : (
          <ul className="space-y-2 max-h-96 overflow-y-auto">
            {visitors.map((visitor, index) => (
              <li
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <User className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm">زائر ID: {visitor}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default VisitorsList;
