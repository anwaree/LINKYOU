import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: number;
  gradient: string;
}

const StatCard = ({ icon, title, value, gradient }: StatCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-in fade-in slide-in-from-bottom">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-xl bg-gradient-to-br ${gradient} text-white`}>
            {icon}
          </div>
          <div className="flex-1">
            <p className="text-muted-foreground text-sm mb-1">{title}</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {value}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
