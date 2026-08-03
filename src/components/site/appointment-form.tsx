import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const times = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];
const doctors = ["Dr. Amara Osei", "Dr. Leo Vasquez", "Dr. Priya Nandan", "Dr. Ken Watanabe"];
const petTypes = ["Dog", "Cat", "Bird", "Rabbit", "Other"];

export function AppointmentForm() {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="grid place-items-center rounded-4xl border border-border bg-card p-12 text-center shadow-soft">
        <CheckCircle2 className="size-16 text-secondary animate-paw-bounce" />
        <h3 className="mt-6 text-2xl">Appointment confirmed</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          {date ? format(date, "EEEE, d MMMM") : "Your visit"} at {time ?? "the chosen time"}. A
          confirmation is on its way to your inbox.
        </p>
        <Button className="mt-8" variant="outline" onClick={() => setDone(false)}>
          Book another visit
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        toast.success("Appointment booked");
      }}
      className="grid gap-5 rounded-4xl border border-border bg-card p-8 shadow-soft sm:grid-cols-2 sm:p-10"
    >
      <Field id="owner" label="Owner Name" placeholder="Jamie Rivera" />
      <Field id="pet" label="Pet Name" placeholder="Milo" />

      <div className="space-y-2">
        <Label>Pet Type</Label>
        <Select required>
          <SelectTrigger className="h-11 rounded-2xl">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            {petTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Doctor</Label>
        <Select required>
          <SelectTrigger className="h-11 rounded-2xl">
            <SelectValue placeholder="Select doctor" />
          </SelectTrigger>
          <SelectContent>
            {doctors.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className={cn(
                "h-11 w-full justify-start rounded-2xl font-normal",
                !date && "text-muted-foreground",
              )}
            >
              <CalendarIcon />
              {date ? format(date, "PPP") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              className={cn("p-3 pointer-events-auto")}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label>Time</Label>
        <div className="flex flex-wrap gap-2">
          {times.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTime(t)}
              className={cn(
                "rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300",
                time === t
                  ? "gradient-primary text-primary-foreground shadow-glow"
                  : "bg-muted text-muted-foreground hover:text-primary",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Field id="phone" label="Phone" type="tel" placeholder="+1 555 902 4410" />
      <Field id="email" label="Email" type="email" placeholder="you@email.com" />

      <Button type="submit" variant="hero" size="lg" className="sm:col-span-2">
        Confirm Appointment
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} required placeholder={placeholder} className="h-11 rounded-2xl" />
    </div>
  );
}