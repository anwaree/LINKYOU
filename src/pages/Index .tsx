import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link2, TrendingUp, Users, Eye, Plus, Play, Square, History } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import StatCard from "@/components/StatCard";
import SitesList from "@/components/SitesList";
import VisitorsList from "@/components/VisitorsList";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Index = () => {
  const { toast } = useToast();
  const [userLink, setUserLink] = useState("");
  const [links, setLinks] = useState<string[]>([]);
  const [visitedCount, setVisitedCount] = useState(0);
  const [visitorCount, setVisitorCount] = useState(0);
  const [visitors, setVisitors] = useState<number[]>([]);
  const [isExchanging, setIsExchanging] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCountdown, setShowCountdown] = useState(false);
  const [openedWindow, setOpenedWindow] = useState<Window | null>(null);
  const [visitedSites, setVisitedSites] = useState<Array<{url: string, timestamp: number}>>([]);

  useEffect(() => {
    const storedLinks = localStorage.getItem("exchangeLinks");
    const storedVisitedCount = localStorage.getItem("visitedCount");
    const storedVisitorCount = localStorage.getItem("visitorCount");
    const storedVisitors = localStorage.getItem("visitors");
    const storedVisitedSites = localStorage.getItem("visitedSites");

    if (storedLinks) {
      setLinks(JSON.parse(storedLinks));
    } else {
      const defaultLinks = [
        "https://dzcom55.blogspot.com/",
        "https://iptvfree-m3ulist.blogspot.com/",
        "https://www.adstoo4.kozow.com/",
        "https://mood4too.blogspot.com/",
        "https://nnto4.blogspot.com/2020/02/blog-post_53.html",
        "https://www.dzto4.casacam.net/",
        "https://godbay56.blogspot.com/2023/02/m3u-smart-iptv.html",
        "https://gods45.blogspot.com/2023/05/cyberghost-vpn-lg.html",
        "https://dzcomfree.blogspot.com/",
        "https://gods45.blogspot.com/2015/07/blog-post_29.html",
        "https://freeiptv7satt.blogspot.com/",
        "https://iptv-m3ufree.blogspot.com",
        "https://gods45.blogspot.com/2015/07/10_25.html",
        "https://gods45.blogspot.com/"
      ];
      setLinks(defaultLinks);
      localStorage.setItem("exchangeLinks", JSON.stringify(defaultLinks));
    }
    
    if (storedVisitedCount) setVisitedCount(parseInt(storedVisitedCount));
    if (storedVisitorCount) setVisitorCount(parseInt(storedVisitorCount));
    if (storedVisitors) setVisitors(JSON.parse(storedVisitors));
    if (storedVisitedSites) setVisitedSites(JSON.parse(storedVisitedSites));

    trackVisitor();
  }, []);

  const trackVisitor = () => {
    const visitorIP = Math.floor(Math.random() * 1000000);
    const storedVisitors = localStorage.getItem("visitors");
    const currentVisitors = storedVisitors ? JSON.parse(storedVisitors) : [];
    
    if (!currentVisitors.includes(visitorIP)) {
      const newVisitors = [...currentVisitors, visitorIP];
      setVisitors(newVisitors);
      const newCount = currentVisitors.length + 1;
      setVisitorCount(newCount);
      localStorage.setItem("visitors", JSON.stringify(newVisitors));
      localStorage.setItem("visitorCount", newCount.toString());
    }
  };

  const addLink = () => {
    const trimmedLink = userLink.trim();
    
    if (!trimmedLink.startsWith("http")) {
      toast({
        title: "خطأ في الرابط",
        description: "يرجى إدخال رابط صحيح يبدأ بـ http",
        variant: "destructive",
      });
      return;
    }

    if (links.includes(trimmedLink)) {
      toast({
        title: "رابط موجود",
        description: "هذا الرابط موجود بالفعل في القائمة",
        variant: "destructive",
      });
      return;
    }

    const newLinks = [...links, trimmedLink];
    setLinks(newLinks);
    localStorage.setItem("exchangeLinks", JSON.stringify(newLinks));
    setUserLink("");
    
    toast({
      title: "تم إضافة الرابط بنجاح",
      description: "تم إضافة موقعك إلى قائمة التبادل",
    });
  };

  const startAutoRedirect = () => {
    if (links.length === 0) {
      toast({
        title: "لا توجد روابط",
        description: "يرجى إضافة رابط واحد على الأقل للبدء",
        variant: "destructive",
      });
      return;
    }

    setIsExchanging(true);
    setShowCountdown(true);
    
    // فتح أول صفحة فوراً
    const currentUrl = links[currentIndex];
    const newWindow = window.open(currentUrl, "_blank");
    setOpenedWindow(newWindow);
    
    const visitedSite = {
      url: currentUrl,
      timestamp: Date.now()
    };
    const newVisitedSites = [...visitedSites, visitedSite];
    setVisitedSites(newVisitedSites);
    localStorage.setItem("visitedSites", JSON.stringify(newVisitedSites));
    
    const newIndex = (currentIndex + 1) % links.length;
    setCurrentIndex(newIndex);
    
    const newVisitedCount = visitedCount + 1;
    setVisitedCount(newVisitedCount);
    localStorage.setItem("visitedCount", newVisitedCount.toString());
    
    // بدء التبادل التلقائي بعد 10 ثواني
    setTimeout(() => autoRedirect(), 10000);
  };

  const stopExchange = () => {
    setIsExchanging(false);
    setShowCountdown(false);
    if (openedWindow) {
      openedWindow.close();
      setOpenedWindow(null);
    }
    toast({
      title: "تم إيقاف التبادل",
      description: "تم إيقاف عملية التبادل التلقائي",
    });
  };

  const autoRedirect = () => {
    if (!isExchanging) return;
    
    // إغلاق الصفحة الحالية
    if (openedWindow) {
      openedWindow.close();
    }
    
    // فتح الصفحة التالية
    const currentUrl = links[currentIndex];
    const newWindow = window.open(currentUrl, "_blank");
    setOpenedWindow(newWindow);
    
    // تسجيل الموقع المزار
    const visitedSite = {
      url: currentUrl,
      timestamp: Date.now()
    };
    const newVisitedSites = [...visitedSites, visitedSite];
    setVisitedSites(newVisitedSites);
    localStorage.setItem("visitedSites", JSON.stringify(newVisitedSites));
    
    const newIndex = (currentIndex + 1) % links.length;
    setCurrentIndex(newIndex);
    
    const newVisitedCount = visitedCount + 1;
    setVisitedCount(newVisitedCount);
    localStorage.setItem("visitedCount", newVisitedCount.toString());

    // الانتقال للصفحة التالية بعد 10 ثواني
    setTimeout(() => autoRedirect(), 10000);
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {showCountdown && <CountdownTimer />}
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top duration-700">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent">
              <TrendingUp className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            تبادل الزيارات التلقائي
          </h1>
          <p className="text-muted-foreground text-lg">
            قم بزيادة عدد زوار موقعك من خلال تبادل الزيارات مع المواقع الأخرى
          </p>
        </div>

        <Card className="mb-8 shadow-lg animate-in fade-in slide-in-from-bottom duration-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Link2 className="w-6 h-6 text-primary" />
              إضافة موقعك
            </CardTitle>
            <CardDescription className="text-base">
              أدخل رابط موقعك ليتم إدراجه في قائمة التبادل
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                type="url"
                placeholder="https://example.com"
                value={userLink}
                onChange={(e) => setUserLink(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addLink()}
                className="flex-1 text-lg h-12"
              />
              <Button 
                onClick={addLink}
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                <Plus className="w-5 h-5 ml-2" />
                إضافة
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Dialog>
            <DialogTrigger asChild>
              <div className="cursor-pointer">
                <StatCard
                  icon={<Eye className="w-6 h-6" />}
                  title="المواقع التي زرتها"
                  value={visitedCount}
                  gradient="from-primary to-accent"
                />
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-2xl">
                  <History className="w-6 h-6 text-primary" />
                  سجل المواقع المزارة
                </DialogTitle>
                <DialogDescription>
                  قائمة بجميع المواقع التي قمت بزيارتها خلال التبادل
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                {visitedSites.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    لم تقم بزيارة أي موقع بعد
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {visitedSites.map((site, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <div className="flex-1">
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline font-medium break-all"
                          >
                            {site.url}
                          </a>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(site.timestamp).toLocaleString('ar-SA', {
                              dateStyle: 'short',
                              timeStyle: 'short'
                            })}
                          </p>
                        </div>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full whitespace-nowrap">
                          #{visitedSites.length - index}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </DialogContent>
          </Dialog>
          
          <StatCard
            icon={<Users className="w-6 h-6" />}
            title="عدد الزوار لموقعك"
            value={visitorCount}
            gradient="from-accent to-primary"
          />
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <Button
            onClick={startAutoRedirect}
            disabled={isExchanging || links.length === 0}
            size="lg"
            className="bg-gradient-to-r from-success to-success/90 hover:opacity-90 transition-all shadow-lg hover:shadow-xl text-lg px-8 py-6"
          >
            <Play className="w-6 h-6 ml-2" />
            بدء التبادل التلقائي
          </Button>
          
          {isExchanging && (
            <Button
              onClick={stopExchange}
              size="lg"
              variant="destructive"
              className="shadow-lg hover:shadow-xl text-lg px-8 py-6"
            >
              إيقاف التبادل
            </Button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <VisitorsList visitors={visitors} />
          <SitesList sites={links} />
        </div>
      </div>
    </div>
  );
};

export default Index;
