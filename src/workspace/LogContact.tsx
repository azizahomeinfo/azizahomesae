import { useEffect, useState } from "react";
import { MessageSquarePlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useWorkspace } from "./WorkspaceProvider";
import { CHANNELS, OUTCOMES, plusDays, useLogContact, type Channel, type Outcome } from "./leadContacts";
import { todayISO } from "./format";

const Chip = ({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={on}
    className={cn(
      "rounded-full border px-3 py-1.5 text-sm transition-colors",
      on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground",
    )}
  >
    {children}
  </button>
);

/**
 * Logging a contact is the thing sales must do twenty times a day, so it is three taps and a
 * sentence: channel, outcome, what was said, and when to come back. Everything the lead row needs
 * (last contact, next follow-up, status) is derived from this by ws_lead_contact_trg.
 */
const LogContact = ({
  leadId, leadName, suggestedFollowUp, variant = "default", className,
}: {
  leadId: string;
  leadName: string;
  /** Pre-fills the date box when the lead already has a follow-up booked. */
  suggestedFollowUp?: string | null;
  variant?: "default" | "outline";
  className?: string;
}) => {
  const { member } = useWorkspace();
  const log = useLogContact();
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<Channel>("WhatsApp");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [note, setNote] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [nextFollow, setNextFollow] = useState("");
  const [when, setWhen] = useState(todayISO());

  useEffect(() => {
    if (!open) return;
    setChannel("WhatsApp");
    setOutcome(null);
    setNote("");
    setNextStep("");
    setNextFollow(suggestedFollowUp && suggestedFollowUp >= todayISO() ? suggestedFollowUp : "");
    setWhen(todayISO());
  }, [open, suggestedFollowUp]);

  const save = async () => {
    if (!member) return;
    if (!outcome) return toast.error("Pick what came of it");
    if (when > todayISO()) return toast.error("A contact can't be logged for a future date");
    if (nextFollow && nextFollow < todayISO()) return toast.error("The next follow-up can't be in the past");
    try {
      await log.mutateAsync({
        leadId, by: member.user_id, channel, outcome,
        note, nextStep, nextFollow: nextFollow || null,
        // Today keeps the real clock time so two logs on one day stay in order; an earlier date is
        // stamped at midday, which reads correctly in any timezone the list is sorted in.
        happenedAt: when === todayISO() ? new Date().toISOString() : `${when}T12:00:00Z`,
      });
      toast.success(nextFollow ? `Logged — back to ${leadName} on ${nextFollow}` : "Contact logged");
      setOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not log the contact");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} className={className}>
          <MessageSquarePlus className="mr-1.5 h-4 w-4" aria-hidden />Log contact
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Log contact — {leadName}</DialogTitle>
          <DialogDescription>What happened, and when you'll come back to them.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>How</Label>
            <div className="flex flex-wrap gap-2">
              {CHANNELS.map((c) => <Chip key={c} on={channel === c} onClick={() => setChannel(c)}>{c}</Chip>)}
            </div>
          </div>

          <div className="space-y-2">
            <Label>What came of it</Label>
            <div className="flex flex-wrap gap-2">
              {OUTCOMES.map((o) => <Chip key={o} on={outcome === o} onClick={() => setOutcome(o)}>{o}</Chip>)}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lc-note">What they said</Label>
            <Textarea id="lc-note" rows={3} maxLength={4000} value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="Asked for the 2-bed package price, handover in March." />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lc-step">Next step</Label>
              <Input id="lc-step" maxLength={300} value={nextStep} onChange={(e) => setNextStep(e.target.value)}
                placeholder="Send the Terra package" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lc-when">Contacted on</Label>
              <Input id="lc-when" type="date" max={todayISO()} value={when} onChange={(e) => setWhen(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lc-next">Come back on</Label>
            <div className="flex flex-wrap items-center gap-2">
              <Input id="lc-next" type="date" min={todayISO()} className="w-44"
                value={nextFollow} onChange={(e) => setNextFollow(e.target.value)} />
              <Chip on={nextFollow === plusDays(1)} onClick={() => setNextFollow(plusDays(1))}>Tomorrow</Chip>
              <Chip on={nextFollow === plusDays(3)} onClick={() => setNextFollow(plusDays(3))}>+3 days</Chip>
              <Chip on={nextFollow === plusDays(7)} onClick={() => setNextFollow(plusDays(7))}>Next week</Chip>
              {nextFollow && <Chip on={false} onClick={() => setNextFollow("")}>Clear</Chip>}
            </div>
            {!nextFollow && <p className="text-xs text-muted-foreground">Without a date this lead shows up as “no next step”.</p>}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={save} disabled={log.isPending}>{log.isPending ? "Saving…" : "Save"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LogContact;
