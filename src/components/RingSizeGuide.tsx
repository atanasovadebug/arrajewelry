import { useState } from "react";
import { Ruler } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ringSizeChart from "@/assets/ring-size-guide.png.asset.json";

export function RingSizeGuide() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="link"
          className="h-auto p-0 gap-1.5 text-xs text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
        >
          <Ruler className="w-3.5 h-3.5" />
          Как да разбера размера си?
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg">Таблица с размери на пръстени</DialogTitle>
        </DialogHeader>
        <div className="mt-2">
          <img
            src={ringSizeChart.url}
            alt="Таблица с US размери на пръстени от 1.5 до 11.5, вътрешен диаметър в милиметри, приблизителен EU размер и указания за измерване"
            className="w-full rounded-md"
          />
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            Измерете вътрешния диаметър на пръстен, който ви пасва, в най-широката му част и сравнете стойността в милиметри с таблицата. EU размерът е приблизителен. При граничен размер проверете с бижутер.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
