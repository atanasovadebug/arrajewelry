import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Trash2, Plus, Loader2 } from "lucide-react";

interface DiscountCode {
  id: string;
  code: string;
  percent: number;
  applies_to: string;
  is_active: boolean;
  created_at: string;
}

export function normalizeCode(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "");
}

export default function DiscountCodesManager() {
  const [codes, setCodes] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState("10");
  const [appliesTo, setAppliesTo] = useState("all");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from("discount_codes").select("*").order("created_at", { ascending: false });
    if (error) toast.error("Грешка при зареждане на кодовете");
    setCodes((data as DiscountCode[]) || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    const c = normalizeCode(code);
    const p = parseInt(percent, 10);
    if (c.length < 2) return toast.error("Въведете код (поне 2 символа)");
    if (!(p >= 1 && p <= 90)) return toast.error("Отстъпката трябва да е между 1 и 90%");
    setSaving(true);
    const { error } = await supabase.from("discount_codes").insert({ code: c, percent: p, applies_to: appliesTo });
    setSaving(false);
    if (error) return toast.error(error.code === "23505" ? "Този код вече съществува" : "Грешка при създаване");
    toast.success(`Кодът ${c.toUpperCase()} е създаден`);
    setCode("");
    load();
  };

  const toggle = async (row: DiscountCode) => {
    const { error } = await supabase.from("discount_codes").update({ is_active: !row.is_active }).eq("id", row.id);
    if (error) return toast.error("Грешка при промяна");
    toast.success(row.is_active ? "Кодът е спрян" : "Кодът е активиран");
    load();
  };

  const remove = async (row: DiscountCode) => {
    if (!confirm(`Изтриване на код ${row.code.toUpperCase()}?`)) return;
    const { error } = await supabase.from("discount_codes").delete().eq("id", row.id);
    if (error) return toast.error("Грешка при изтриване");
    load();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Нов код за отстъпка</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-4 items-end">
          <div className="space-y-2">
            <Label>Код</Label>
            <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="напр. SUMMER15" />
          </div>
          <div className="space-y-2">
            <Label>Отстъпка (%)</Label>
            <Input type="number" min={1} max={90} value={percent} onChange={(e) => setPercent(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Важи за</Label>
            <Select value={appliesTo} onValueChange={setAppliesTo}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Всички продукти</SelectItem>
                <SelectItem value="moissanite">Само Мойсанит</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={create} disabled={saving} className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Създай код
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Кодове ({codes.length})</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <Loader2 className="h-6 w-6 animate-spin mx-auto" />
          ) : codes.length === 0 ? (
            <p className="text-muted-foreground text-center py-6">Няма създадени кодове.</p>
          ) : (
            <div className="divide-y divide-border">
              {codes.map((row) => (
                <div key={row.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="font-mono font-semibold">{row.code.toUpperCase()}</span>
                  <Badge variant="secondary">−{row.percent}%</Badge>
                  <span className="text-sm text-muted-foreground">
                    {row.applies_to === "moissanite" ? "Само Мойсанит" : "Всички продукти"}
                  </span>
                  <div className="ml-auto flex items-center gap-3">
                    <span className="text-sm">{row.is_active ? "Активен" : "Спрян"}</span>
                    <Switch checked={row.is_active} onCheckedChange={() => toggle(row)} aria-label="Активен" />
                    <Button variant="ghost" size="icon" onClick={() => remove(row)} aria-label="Изтрий">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
