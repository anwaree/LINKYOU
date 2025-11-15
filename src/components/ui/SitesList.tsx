import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Globe } from "lucide-react";

interface SitesListProps {
  sites: string[];
}

const SitesList = ({ sites }: SitesListProps) => {
  return (
    <Card className="shadow-lg animate-in fade-in slide-in-from-right duration-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Globe className="w-5 h-5 text-primary" />
          المواقع المضافة
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sites.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">لا توجد مواقع مضافة بعد</p>
        ) : (
          <ul className="space-y-2 max-h-96 overflow-y-auto">
            {sites.map((site, index) => (
              <li
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group"
              >
                <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href={site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-sm truncate hover:text-primary transition-colors"
                >
                  {site}
                </a>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default SitesList;
