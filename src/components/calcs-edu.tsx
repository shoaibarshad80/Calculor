"use client";

import * as React from "react";
import { Check, Copy, Plus, X } from "lucide-react";
import {
  ActionButtons,
  CalcFormCard,
  CalcInputs,
  Field,
  ModePills,
  NumInput,
  ResultMain,
  ResultNote,
  ResultPanel,
  ResultRows,
  SelectInput,
  TextInput,
} from "@/components/calc-ui";
import { fmtNum, parseNum } from "@/lib/calc-helpers";
import {
  GRADE_SCALES,
  getScale,
  pointForLabel,
  pointForPercent,
  scaleOptions,
  type GradeScale,
} from "@/lib/grade-scales";
import type { University } from "@/lib/universities";

/* ------------------------------------------------------------------ */
/* Shared row machinery                                                */
/* ------------------------------------------------------------------ */

interface Row {
  uid: number;
  name: string;
  credits: string;
  grade: string; // band label (letter scales) or raw number string
}

let rowSeq = 1;
function makeRow(name = ""): Row {
  return { uid: rowSeq++, name, credits: "", grade: "" };
}

function RowErrors({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{msg}</p>;
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground/80 transition-colors hover:bg-red-500/10 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
    >
      <X className="size-4" aria-hidden />
    </button>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-dashed border-border px-4 text-sm font-semibold text-emerald-600 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
    >
      <Plus className="size-4" aria-hidden /> {label}
    </button>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-lg border border-border bg-card px-3.5 text-sm font-semibold text-foreground/80 shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      {copied ? (
        <>
          <Check className="size-4 text-emerald-500" aria-hidden /> Copied!
        </>
      ) : (
        <>
          <Copy className="size-4" aria-hidden /> Copy result
        </>
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Grade-point resolution per scale                                    */
/* ------------------------------------------------------------------ */

function rowGradePoint(scale: GradeScale, grade: string): number | null {
  if (grade === "") return null;
  if (scale.entry === "letter") return pointForLabel(scale, grade);
  if (scale.entry === "percent") {
    const pct = parseNum(grade);
    if (pct === null || pct < 0 || pct > 100) return null;
    return pointForPercent(scale, pct);
  }
  const n = parseNum(grade);
  if (n === null || n < 0 || n > scale.max) return null;
  return n;
}

/* ------------------------------------------------------------------ */
/* Scale banner (university context)                                   */
/* ------------------------------------------------------------------ */

function ScaleBanner({ university }: { university: University }) {
  const scale = university.scaleId ? getScale(university.scaleId) : undefined;
  const country = university.note;

  if (scale) {
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 sm:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Check className="size-4 shrink-0 text-emerald-500" aria-hidden />
          Verified grading scale — {scale.name}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Source: {scale.source} · Last verified {scale.lastVerified}.
          {scale.note ? ` ${scale.note}` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.08] p-4 sm:p-5">
      <p className="text-sm font-bold text-foreground">
        We don&apos;t currently have a verified grading scale for this university.
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        Use our standard GPA calculator or select your grading scale manually below.
        {country ? ` ${country}` : ""}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* University GPA Calculator (also serves as the standard GPA calc)    */
/* ------------------------------------------------------------------ */

export interface UniversityGpaCalcProps {
  university?: University;
  initialScaleId?: string;
  lockScale?: boolean;
  defaultCourseName?: string;
}

export function UniversityGpaCalc({
  university,
  initialScaleId = "us-4.0",
  lockScale = false,
  defaultCourseName = "",
}: UniversityGpaCalcProps) {
  const [scaleId, setScaleId] = React.useState(university?.scaleId ?? initialScaleId);
  const scale = getScale(scaleId) ?? GRADE_SCALES[0];
  const [rows, setRows] = React.useState<Row[]>(() => [
    makeRow(defaultCourseName || "Course 1"),
    makeRow("Course 2"),
    makeRow("Course 3"),
    makeRow(""),
  ]);
  const [errors, setErrors] = React.useState<Record<number, string>>({});
  const [formError, setFormError] = React.useState("");
  const [showTotals, setShowTotals] = React.useState(false);

  // Live per-row + total computation — the table reacts as you type.
  const computed = React.useMemo(() => {
    let points = 0;
    let credits = 0;
    const perRow: Record<number, number | null> = {};
    for (const r of rows) {
      const gp = rowGradePoint(scale, r.grade);
      const cr = parseNum(r.credits);
      perRow[r.uid] = gp !== null ? gp : null;
      if (gp !== null && cr !== null && cr > 0) {
        points += gp * cr;
        credits += cr;
      }
    }
    return { points, credits, gpa: credits > 0 ? points / credits : null, perRow };
  }, [rows, scale]);

  const update = (uid: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.uid === uid ? { ...r, ...patch } : r)));

  const clearRowError = (uid: number) =>
    setErrors((e) => {
      if (!(uid in e)) return e;
      const rest = { ...e };
      delete rest[uid];
      return rest;
    });

  const addRow = () => {
    if (rows.length < 20) setRows((rs) => [...rs, makeRow()]);
  };

  const removeRow = (uid: number) => {
    setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.uid !== uid) : rs));
    setErrors({});
    setFormError("");
  };

  const handleCalc = () => {
    const errs: Record<number, string> = {};
    let counted = 0;
    for (const r of rows) {
      const hasName = r.name.trim() !== "";
      const credits = parseNum(r.credits);
      const hasGrade = r.grade !== "";
      if (!hasName && r.credits === "" && !hasGrade) continue; // fully empty row
      const gp = rowGradePoint(scale, r.grade);
      if (credits === null || credits <= 0) errs[r.uid] = "Credit hours must be a number greater than 0.";
      else if (credits > 30) errs[r.uid] = "Credits look too high (max 30 per course).";
      else if (gp === null) {
        errs[r.uid] =
          scale.entry === "letter"
            ? "Select a grade."
            : scale.entry === "percent"
              ? `Enter marks between 0 and 100.`
              : `Enter a grade point between 0 and ${scale.max}.`;
      } else counted++;
    }
    if (counted === 0) setFormError("Add at least one course with credit hours and a grade.");
    else setFormError("");
    setErrors(errs);
    setShowTotals(counted > 0 && Object.keys(errs).length === 0);
  };

  const reset = () => {
    setRows([makeRow(defaultCourseName || "Course 1"), makeRow("Course 2"), makeRow("Course 3"), makeRow("")]);
    setErrors({});
    setFormError("");
    setShowTotals(false);
  };

  const gpLabel = scale.entry === "letter" ? "Grade" : scale.entry === "percent" ? "Marks (%)" : `Grade (0–${scale.max})`;
  const resultText =
    computed.gpa !== null
      ? `GPA ${computed.gpa.toFixed(2)} · ${fmtNum(computed.credits, 1)} credit hours · ${fmtNum(computed.points, 1)} grade points — via CalcHub`
      : "";

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        {university && (
          <div className="space-y-3">
            <ScaleBanner university={university} />
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Grading scale" htmlFor="gpa-scale" hint={lockScale ? `Locked to ${scale.name}.` : "Letter, marks or points — depends on the scale."}>
            <SelectInput
              id="gpa-scale"
              value={scaleId}
              onChange={(v) => {
                setScaleId(v);
                setErrors({});
                setFormError("");
              }}
              options={GRADE_SCALES.map((s) => ({ value: s.id, label: s.name }))}
              disabled={lockScale}
            />
          </Field>
          <div className="hidden items-end sm:flex">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Max GPA on this scale: <strong className="font-semibold text-foreground/80">{scale.max}</strong>
              {university?.scaleId ? " · verified scale" : ""}
            </p>
          </div>
        </div>

        {/* Course rows — desktop table */}
        <div className="min-w-0 space-y-4">
          <div className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_96px_132px_84px_36px]">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Course (optional)</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Credits</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">{gpLabel}</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Points</span>
            <span />
          </div>
          {rows.map((r) => {
            const gp = computed.perRow[r.uid];
            return (
              <div key={r.uid} className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_96px_132px_84px_36px] sm:items-center">
                <TextInput id={`gpa-name-d-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder="Course name (e.g. Mathematics)" />
                <NumInput
                  id={`gpa-cr-d-${r.uid}`}
                  value={r.credits}
                  onChange={(v) => { update(r.uid, { credits: v }); clearRowError(r.uid); }}
                  placeholder="e.g. 3"
                  inputMode="decimal"
                  invalid={!!errors[r.uid]}
                />
                {scale.entry === "letter" ? (
                  <SelectInput
                    id={`gpa-gr-d-${r.uid}`}
                    value={r.grade}
                    onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }}
                    options={[{ value: "", label: "Grade…" }, ...scaleOptions(scale)]}
                    invalid={!!errors[r.uid]}
                  />
                ) : (
                  <NumInput
                    id={`gpa-gr-d-${r.uid}`}
                    value={r.grade}
                    onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }}
                    placeholder={scale.entry === "percent" ? "e.g. 85" : `0–${scale.max}`}
                    invalid={!!errors[r.uid]}
                  />
                )}
                <span aria-live="polite" className="text-center text-sm font-bold text-foreground/85">
                  {gp !== null ? gp.toFixed(1) : "—"}
                </span>
                <RemoveButton label={`Remove course ${r.uid}`} onClick={() => removeRow(r.uid)} />
              </div>
            );
          })}
          {errors && rows.some((r) => errors[r.uid]) && (
            <div className="hidden sm:block">
              {rows.filter((r) => errors[r.uid]).map((r) => (
                <RowErrors key={r.uid} msg={`${r.name.trim() || `Row ${r.uid % 100}`}: ${errors[r.uid]}`} />
              ))}
            </div>
          )}
          {formError && <p role="alert" className="hidden text-xs font-medium text-red-600 sm:block dark:text-red-400">{formError}</p>}

          {/* Course rows — mobile cards */}
          <div className="space-y-4 sm:hidden">
            {rows.map((r, idx) => {
              const gp = computed.perRow[r.uid];
              return (
                <div key={r.uid} className="rounded-2xl border border-border bg-background/60 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-bold text-foreground/90">Course {idx + 1}</p>
                    <RemoveButton label={`Remove course ${idx + 1}`} onClick={() => removeRow(r.uid)} />
                  </div>
                  <div className="space-y-3">
                    <Field label="Course name" htmlFor={`gpa-name-m-${r.uid}`}>
                      <TextInput id={`gpa-name-m-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder="e.g. Programming" />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Credit hours" htmlFor={`gpa-cr-m-${r.uid}`} error={errors[r.uid]}>
                        <NumInput
                          id={`gpa-cr-m-${r.uid}`}
                          value={r.credits}
                          onChange={(v) => { update(r.uid, { credits: v }); clearRowError(r.uid); }}
                          placeholder="e.g. 3"
                          inputMode="decimal"
                          invalid={!!errors[r.uid]}
                        />
                      </Field>
                      <Field label={gpLabel} htmlFor={`gpa-gr-m-${r.uid}`}>
                        {scale.entry === "letter" ? (
                          <SelectInput
                            id={`gpa-gr-m-${r.uid}`}
                            value={r.grade}
                            onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }}
                            options={[{ value: "", label: "Grade…" }, ...scaleOptions(scale)]}
                          />
                        ) : (
                          <NumInput
                            id={`gpa-gr-m-${r.uid}`}
                            value={r.grade}
                            onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }}
                            placeholder={scale.entry === "percent" ? "e.g. 85" : `0–${scale.max}`}
                          />
                        )}
                      </Field>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3.5 py-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Grade points</span>
                      <span aria-live="polite" className="text-sm font-bold text-foreground">
                        {gp !== null ? gp.toFixed(1) : "—"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            {formError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{formError}</p>}
          </div>

          <AddButton label="Add course" onClick={addRow} />
        </div>

        <ActionButtons onReset={reset} />
      </CalcInputs>

      <ResultPanel emptyHint="Fill in your courses with credit hours and grades — the GPA updates live as you type.">
        <ResultMain
          label={university ? "Current GPA" : "Your GPA"}
          value={computed.gpa !== null ? computed.gpa.toFixed(2) : "—"}
          sub={`On the ${scale.name} (max ${scale.max})`}
        />
        <ResultRows
          rows={[
            { label: "Total credit hours", value: fmtNum(computed.credits, 1), strong: true },
            { label: "Total grade points", value: fmtNum(computed.points, 1), strong: true },
            { label: "Counted courses", value: String(rows.filter((r) => rowGradePoint(scale, r.grade) !== null && (parseNum(r.credits) ?? 0) > 0).length) },
          ]}
        />
        {computed.gpa !== null && resultText && (
          <div className="pt-4">
            <CopyButton text={resultText} />
          </div>
        )}
        <ResultNote>
          GPA = total grade points ÷ total credit hours. Each row multiplies your grade&apos;s grade
          points by its credit hours — exactly how registrars compute it.
          {showTotals && computed.gpa === null ? " Add credits and a grade to at least one course." : ""}
        </ResultNote>
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ------------------------------------------------------------------ */
/* CGPA Calculator — live totals + semester summary                    */
/* ------------------------------------------------------------------ */

export function CgpaCalc() {
  const [scaleMax, setScaleMax] = React.useState("10");
  const max = Number(scaleMax);
  const [rows, setRows] = React.useState<Row[]>(() => [makeRow("Semester 1"), makeRow("Semester 2"), makeRow("Semester 3")]);
  const [errors, setErrors] = React.useState<Record<number, string>>({});
  const [formError, setFormError] = React.useState("");

  const computed = React.useMemo(() => {
    let points = 0;
    let credits = 0;
    const summary: { name: string; gpa: number; credits: number; points: number }[] = [];
    for (const r of rows) {
      const gpa = parseNum(r.grade);
      const cr = parseNum(r.credits);
      if (gpa !== null && gpa >= 0 && gpa <= max && cr !== null && cr > 0) {
        points += gpa * cr;
        credits += cr;
        summary.push({ name: r.name.trim() || `Semester ${summary.length + 1}`, gpa, credits: cr, points: gpa * cr });
      }
    }
    return { points, credits, cgpa: credits > 0 ? points / credits : null, summary };
  }, [rows, max]);

  const update = (uid: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.uid === uid ? { ...r, ...patch } : r)));

  const clearRowError = (uid: number) =>
    setErrors((e) => {
      if (!(uid in e)) return e;
      const rest = { ...e };
      delete rest[uid];
      return rest;
    });

  const addRow = () => {
    if (rows.length < 20) setRows((rs) => [...rs, makeRow(`Semester ${rs.length + 1}`)]);
  };

  const removeRow = (uid: number) => {
    setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.uid !== uid) : rs));
    setErrors({});
    setFormError("");
  };

  const handleCalc = () => {
    const errs: Record<number, string> = {};
    let counted = 0;
    for (const r of rows) {
      const gpa = parseNum(r.grade);
      const cr = parseNum(r.credits);
      if (r.grade === "" && r.credits === "") continue;
      if (gpa === null || gpa < 0) errs[r.uid] = "Enter the semester GPA.";
      else if (gpa > max) errs[r.uid] = `GPA cannot exceed the ${max} scale.`;
      else if (cr === null || cr <= 0) errs[r.uid] = "Credits must be a number greater than 0.";
      else counted++;
    }
    if (counted === 0) setFormError("Add at least one semester with GPA and credits.");
    else setFormError("");
    setErrors(errs);
  };

  const reset = () => {
    setRows([makeRow("Semester 1"), makeRow("Semester 2"), makeRow("Semester 3")]);
    setErrors({});
    setFormError("");
  };

  const resultText =
    computed.cgpa !== null
      ? `CGPA ${computed.cgpa.toFixed(2)} · ${fmtNum(computed.credits, 0)} credit hours · ${fmtNum(computed.points, 1)} total points — via CalcHub`
      : "";

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <ModePills
          legend="Grading scale"
          name="cgpa-scale"
          value={scaleMax}
          onChange={(v) => { setScaleMax(v); setErrors({}); setFormError(""); }}
          options={[
            { value: "10", label: "10-point scale" },
            { value: "4", label: "4.0 scale" },
          ]}
        />
        {/* Desktop rows */}
        <div className="min-w-0 space-y-4">
          <div className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_120px_120px_36px]">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Semester (optional)</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">GPA (0–{max})</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Credits</span>
            <span />
          </div>
          {rows.map((r) => (
            <div key={r.uid} className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_120px_120px_36px] sm:items-center">
              <TextInput id={`cgpa-name-d-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder={`e.g. Semester ${r.uid % 100}`} />
              <NumInput id={`cgpa-gpa-d-${r.uid}`} value={r.grade} onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }} placeholder={max === 10 ? "e.g. 8.5" : "e.g. 3.4"} invalid={!!errors[r.uid]} />
              <NumInput id={`cgpa-cr-d-${r.uid}`} value={r.credits} onChange={(v) => { update(r.uid, { credits: v }); clearRowError(r.uid); }} placeholder="e.g. 22" inputMode="decimal" invalid={!!errors[r.uid]} />
              <RemoveButton label={`Remove semester ${r.uid}`} onClick={() => removeRow(r.uid)} />
            </div>
          ))}
          {rows.filter((r) => errors[r.uid]).map((r) => (
            <div key={r.uid} className="hidden sm:block"><RowErrors msg={errors[r.uid]} /></div>
          ))}
          {formError && <p role="alert" className="hidden text-xs font-medium text-red-600 sm:block dark:text-red-400">{formError}</p>}

          {/* Mobile cards */}
          <div className="space-y-4 sm:hidden">
            {rows.map((r, idx) => (
              <div key={r.uid} className="rounded-2xl border border-border bg-background/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-foreground/90">Semester {idx + 1}</p>
                  <RemoveButton label={`Remove semester ${idx + 1}`} onClick={() => removeRow(r.uid)} />
                </div>
                <div className="space-y-3">
                  <Field label="Semester name" htmlFor={`cgpa-name-m-${r.uid}`}>
                    <TextInput id={`cgpa-name-m-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder="e.g. Fall 2025" />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="GPA" htmlFor={`cgpa-gpa-m-${r.uid}`} error={errors[r.uid]}>
                      <NumInput id={`cgpa-gpa-m-${r.uid}`} value={r.grade} onChange={(v) => { update(r.uid, { grade: v }); clearRowError(r.uid); }} placeholder={max === 10 ? "e.g. 8.5" : "e.g. 3.4"} invalid={!!errors[r.uid]} />
                    </Field>
                    <Field label="Credits" htmlFor={`cgpa-cr-m-${r.uid}`}>
                      <NumInput id={`cgpa-cr-m-${r.uid}`} value={r.credits} onChange={(v) => { update(r.uid, { credits: v }); clearRowError(r.uid); }} placeholder="e.g. 22" inputMode="decimal" />
                    </Field>
                  </div>
                </div>
              </div>
            ))}
            {formError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{formError}</p>}
          </div>

          <AddButton label="Add semester" onClick={addRow} />
        </div>
        <ActionButtons onReset={reset} />
      </CalcInputs>

      <ResultPanel emptyHint="Enter each semester's GPA and credits — your CGPA updates live as you type.">
        <ResultMain
          label="Current CGPA"
          value={computed.cgpa !== null ? computed.cgpa.toFixed(2) : "—"}
          sub={`Credit-weighted across ${computed.summary.length} semester${computed.summary.length === 1 ? "" : "s"} · ${max}-point scale`}
        />
        <ResultRows
          rows={[
            { label: "Total credit hours", value: fmtNum(computed.credits, 0), strong: true },
            { label: "Total grade points", value: fmtNum(computed.points, 1), strong: true },
            ...(computed.cgpa !== null
              ? [
                  {
                    label: "Approximate percentage",
                    value: `${fmtNum(max === 10 ? computed.cgpa * 9.5 : (computed.cgpa / 4) * 100, 2)}%`,
                  },
                ]
              : []),
          ]}
        />
        {computed.summary.length > 0 && (
          <div className="pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Semester summary</p>
            <ul className="space-y-1.5">
              {computed.summary.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-3 rounded-lg bg-muted/50 px-3 py-2 text-sm">
                  <span className="min-w-0 truncate text-foreground/80">{s.name}</span>
                  <span className="shrink-0 text-muted-foreground">
                    GPA {fmtNum(s.gpa, 2)} × {fmtNum(s.credits, 0)} cr = <strong className="font-semibold text-foreground">{fmtNum(s.points, 1)}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {computed.cgpa !== null && resultText && (
          <div className="pt-4">
            <CopyButton text={resultText} />
          </div>
        )}
        <ResultNote>
          {max === 10
            ? "Percentage uses the common CGPA × 9.5 conversion (CBSE convention). Many universities publish their own tables — check yours for official documents."
            : "Percentage uses the rough (CGPA ÷ 4) × 100 approximation. Conversion policies vary between institutions."}
        </ResultNote>
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ------------------------------------------------------------------ */
/* Grade Calculator — weighted final grade (calculator #11)            */
/* ------------------------------------------------------------------ */

const LETTER_BANDS: { label: string; min: number }[] = [
  { label: "A", min: 90 },
  { label: "B", min: 80 },
  { label: "C", min: 70 },
  { label: "D", min: 60 },
  { label: "F", min: 0 },
];

function letterFor(pct: number): string {
  return LETTER_BANDS.find((b) => pct >= b.min)?.label ?? "F";
}

interface GRow {
  uid: number;
  name: string;
  score: string;
  weight: string;
}

let gSeq = 1;

export function GradeCalc() {
  const [rows, setRows] = React.useState<GRow[]>(() => [
    { uid: gSeq++, name: "Midterm", score: "", weight: "" },
    { uid: gSeq++, name: "Final exam", score: "", weight: "" },
    { uid: gSeq++, name: "", score: "", weight: "" },
  ]);
  const [errors, setErrors] = React.useState<Record<number, string>>({});
  const [formError, setFormError] = React.useState("");

  const computed = React.useMemo(() => {
    let points = 0;
    let weight = 0;
    for (const r of rows) {
      const s = parseNum(r.score);
      const w = parseNum(r.weight);
      if (s !== null && w !== null && w > 0) {
        points += s * w;
        weight += w;
      }
    }
    return { points, weight, grade: weight > 0 ? points / weight : null };
  }, [rows]);

  const update = (uid: number, patch: Partial<GRow>) =>
    setRows((rs) => rs.map((r) => (r.uid === uid ? { ...r, ...patch } : r)));

  const clearRowError = (uid: number) =>
    setErrors((e) => {
      if (!(uid in e)) return e;
      const rest = { ...e };
      delete rest[uid];
      return rest;
    });

  const addRow = () => {
    if (rows.length < 20) setRows((rs) => [...rs, { uid: gSeq++, name: "", score: "", weight: "" }]);
  };

  const removeRow = (uid: number) => {
    setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.uid !== uid) : rs));
    setErrors({});
    setFormError("");
  };

  const handleCalc = () => {
    const errs: Record<number, string> = {};
    let counted = 0;
    for (const r of rows) {
      const s = parseNum(r.score);
      const w = parseNum(r.weight);
      if (r.score === "" && r.weight === "" && r.name.trim() === "") continue;
      if (s === null || s < 0) errs[r.uid] = "Enter the score as a percentage (0 or more).";
      else if (s > 100) errs[r.uid] = "Scores above 100% look wrong — check the value.";
      else if (w === null || w <= 0) errs[r.uid] = "Enter a weight above 0.";
      else if (w > 100) errs[r.uid] = "A single weight cannot exceed 100%.";
      else counted++;
    }
    if (counted === 0) setFormError("Add at least one item with a score and a weight.");
    else setFormError("");
    setErrors(errs);
  };

  const reset = () => {
    setRows([
      { uid: gSeq++, name: "Midterm", score: "", weight: "" },
      { uid: gSeq++, name: "Final exam", score: "", weight: "" },
      { uid: gSeq++, name: "", score: "", weight: "" },
    ]);
    setErrors({});
    setFormError("");
  };

  const weightTotal = computed.weight;
  const resultText =
    computed.grade !== null
      ? `Final grade ${fmtNum(computed.grade, 2)}% (${letterFor(computed.grade)}) from ${fmtNum(weightTotal, 1)}% weight — via CalcHub`
      : "";

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <div className="min-w-0 space-y-4">
          <div className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_110px_110px_36px]">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Item (optional)</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Score %</span>
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground/80">Weight %</span>
            <span />
          </div>
          {rows.map((r) => (
            <div key={r.uid} className="hidden gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_110px_110px_36px] sm:items-center">
              <TextInput id={`gr-name-d-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder="e.g. Homework" />
              <NumInput id={`gr-score-d-${r.uid}`} value={r.score} onChange={(v) => { update(r.uid, { score: v }); clearRowError(r.uid); }} placeholder="e.g. 85" suffix="%" invalid={!!errors[r.uid]} />
              <NumInput id={`gr-weight-d-${r.uid}`} value={r.weight} onChange={(v) => { update(r.uid, { weight: v }); clearRowError(r.uid); }} placeholder="e.g. 30" suffix="%" inputMode="decimal" invalid={!!errors[r.uid]} />
              <RemoveButton label={`Remove item ${r.uid}`} onClick={() => removeRow(r.uid)} />
            </div>
          ))}
          {rows.filter((r) => errors[r.uid]).map((r) => (
            <div key={r.uid} className="hidden sm:block"><RowErrors msg={errors[r.uid]} /></div>
          ))}
          {formError && <p role="alert" className="hidden text-xs font-medium text-red-600 sm:block dark:text-red-400">{formError}</p>}

          {/* Mobile cards */}
          <div className="space-y-4 sm:hidden">
            {rows.map((r, idx) => (
              <div key={r.uid} className="rounded-2xl border border-border bg-background/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-foreground/90">Item {idx + 1}</p>
                  <RemoveButton label={`Remove item ${idx + 1}`} onClick={() => removeRow(r.uid)} />
                </div>
                <div className="space-y-3">
                  <Field label="Item name" htmlFor={`gr-name-m-${r.uid}`}>
                    <TextInput id={`gr-name-m-${r.uid}`} value={r.name} onChange={(v) => update(r.uid, { name: v })} placeholder="e.g. Midterm" />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Score %" htmlFor={`gr-score-m-${r.uid}`} error={errors[r.uid]}>
                      <NumInput id={`gr-score-m-${r.uid}`} value={r.score} onChange={(v) => { update(r.uid, { score: v }); clearRowError(r.uid); }} placeholder="e.g. 85" suffix="%" invalid={!!errors[r.uid]} />
                    </Field>
                    <Field label="Weight %" htmlFor={`gr-weight-m-${r.uid}`}>
                      <NumInput id={`gr-weight-m-${r.uid}`} value={r.weight} onChange={(v) => { update(r.uid, { weight: v }); clearRowError(r.uid); }} placeholder="e.g. 30" suffix="%" inputMode="decimal" />
                    </Field>
                  </div>
                </div>
              </div>
            ))}
            {formError && <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{formError}</p>}
          </div>

          <AddButton label="Add item" onClick={addRow} />
        </div>
        <ActionButtons onReset={reset} />
      </CalcInputs>

      <ResultPanel emptyHint="Enter each item's score and weight — your final grade updates live as you type.">
        <ResultMain
          label="Final grade"
          value={computed.grade !== null ? `${fmtNum(computed.grade, 2)}%` : "—"}
          sub={computed.grade !== null ? `Estimated letter grade: ${letterFor(computed.grade)}` : undefined}
        />
        <ResultRows
          rows={[
            { label: "Weight counted so far", value: `${fmtNum(weightTotal, 1)}%`, strong: true },
            ...(weightTotal > 0 && Math.abs(weightTotal - 100) > 0.01
              ? [{ label: "Remaining weight", value: `${fmtNum(100 - weightTotal, 1)}%` }]
              : []),
          ]}
        />
        {computed.grade !== null && resultText && (
          <div className="pt-4">
            <CopyButton text={resultText} />
          </div>
        )}
        <ResultNote>
          Final grade = Σ (score × weight) ÷ Σ weight. If weights don&apos;t add up to 100%, the
          result is your grade for the portion completed so far. Letter bands use the common US
          scale (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60).
        </ResultNote>
      </ResultPanel>
    </CalcFormCard>
  );
}
