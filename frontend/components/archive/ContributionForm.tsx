"use client";

/**
 * The one visitor form on the site. No account needed, and only what is really needed:
 *   photo (optional) · the story · your name · the place · one agreement.
 * Everything the server wants but a visitor shouldn't have to type is filled in here:
 *   - the title is taken from the first sentence of the story,
 *   - the name is shown unless "keep my name private" is ticked,
 *   - the single agreement also covers the right to share the photos.
 * "Share a story" (default) appears on the Stories page after admin approval; "?type=photo" is the photos-only
 * variant, which appears in the Gallery ("From visitors"). Everything is sent to POST /api/submissions as "pending".
 */

import { useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { shrinkImage, type PlaceId, type SubmissionType } from "@/lib/submissions";
import { Camera, Check, X } from "lucide-react";
import { digits } from "@/lib/i18n-format";

interface ContributionFormProps {
  initialLocation?: PlaceId;
  initialType?: SubmissionType;
}

const MAX_PHOTOS: Record<SubmissionType, number> = { story: 3, photo: 5 };
const MAX_BYTES = 6 * 1024 * 1024;
const VALID = ["image/jpeg", "image/png", "image/webp"];
const MIN_STORY = 50;

const input =
  "w-full rounded-xl border border-wood/20 bg-cream px-3.5 py-3 text-[15px] text-wood focus:border-marigold focus:outline-none";
const label = "mb-1.5 block text-xs font-semibold text-wood";

type Picked = { file: File; url: string };

/** A short title from the story itself: its first sentence (cut at a word), never fewer than 5 characters. */
function titleFrom(body: string) {
  const text = body.trim().replace(/\s+/g, " ");
  let t = text.split(/[.!?।\n]/)[0].trim();
  if (t.length < 5) t = text;
  if (t.length > 80) t = t.slice(0, 80).replace(/\s+\S*$/, "") + "…";
  return t;
}

export default function ContributionForm({ initialLocation = "22-dhara", initialType = "story" }: ContributionFormProps) {
  const { isNepali } = useLanguage();
  const tr = (en: string, ne: string) => (isNepali ? ne : en);

  const type = initialType;
  const isStory = type === "story";
  const maxPhotos = MAX_PHOTOS[type];

  const [place, setPlace] = useState<PlaceId>(initialLocation);
  const [form, setForm] = useState({ name: "", body: "", private: false, consent: false, website: "" /* honeypot */ });
  const [picked, setPicked] = useState<Picked[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [over, setOver] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type: t } = e.target;
    const v = t === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((f) => ({ ...f, [name]: v }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const addFiles = (list: FileList | File[] | null) => {
    const files = Array.from(list ?? []);
    let problem = "";
    const ok: Picked[] = [];
    for (const f of files) {
      if (!VALID.includes(f.type)) problem = tr("Please use JPEG, PNG or WebP photos.", "कृपया JPEG, PNG वा WebP तस्बिर प्रयोग गर्नुहोस्।");
      else if (f.size > MAX_BYTES * 3) problem = tr("A photo is too large (over 18 MB).", "तस्बिर धेरै ठूलो छ (१८ MB भन्दा बढी)।");
      else ok.push({ file: f, url: URL.createObjectURL(f) });
    }
    const room = maxPhotos - picked.length;
    if (ok.length > room) problem = tr(`You can add up to ${maxPhotos} photos.`, `बढीमा ${digits(maxPhotos, true)} वटा तस्बिर थप्न सकिन्छ।`);
    setPicked((p) => [...p, ...ok.slice(0, Math.max(room, 0))]);
    setErrors((p) => ({ ...p, photos: problem }));
  };

  const removePhoto = (i: number) =>
    setPicked((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, j) => j !== i);
    });

  const validate = () => {
    const e: Record<string, string> = {};
    if (isStory && form.body.trim().length < MIN_STORY) e.body = tr(`Please write a little more (at least ${MIN_STORY} characters).`, `कृपया अलि बढी लेख्नुहोस् (कम्तिमा ${digits(MIN_STORY, true)} अक्षर)।`);
    if (!isStory && !picked.length) e.photos = tr("Add at least one photo.", "कम्तिमा एउटा तस्बिर थप्नुहोस्।");
    if (form.name.trim().length < 2) e.name = tr("Please enter your name.", "कृपया आफ्नो नाम लेख्नुहोस्।");
    if (!form.consent) e.consent = tr("Please tick to agree.", "कृपया सहमति जनाउन टिक गर्नुहोस्।");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setServerError("");
    if (!validate()) {
      setTimeout(() => formRef.current?.querySelector("p.text-vermilion:not([role=alert])")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set("type", type);
      fd.set("place", place);
      fd.set("name", form.name);
      fd.set("attribution", form.private ? "anonymous" : "real_name");
      fd.set("body", form.body);
      fd.set("website", form.website);
      fd.set("consent", String(form.consent));
      fd.set("ownsPhotos", String(form.consent)); // the one agreement also covers the photographs
      if (isStory) fd.set("title", titleFrom(form.body));
      const shrunk = await Promise.all(picked.map((p) => shrinkImage(p.file)));
      shrunk.forEach((f) => fd.append("photos", f));

      const res = await fetch("/api/submissions", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error ?? tr("Could not send. Please try again.", "पठाउन सकिएन। फेरि प्रयास गर्नुहोस्।"));
        return;
      }
      setDone(true);
    } catch {
      setServerError(tr("No connection. Please try again.", "इन्टरनेट जडान छैन। फेरि प्रयास गर्नुहोस्।"));
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    picked.forEach((p) => URL.revokeObjectURL(p.url));
    setPicked([]);
    setForm((f) => ({ ...f, body: "", website: "", consent: false }));
    setErrors({});
    setDone(false);
  }

  if (done) {
    return (
      <div className="wood-frame space-y-5 rounded-3xl bg-paper p-8 text-center text-wood shadow-xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-marigold bg-marigold/30 text-wood"><Check className="h-8 w-8" /></div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold text-brick sm:text-3xl">{tr("Thank you! धन्यवाद", "धन्यवाद! Thank you")}</h3>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-wood/80">
            {isStory
              ? tr("Your story has been sent. An admin will read it first; after approval it will appear on the Stories page.", "तपाईंको कथा पठाइयो। एडमिनले पहिले पढ्नेछन्; स्वीकृत भएपछि यो कथा पृष्ठमा देखिनेछ।")
              : tr("Your photos have been sent. An admin will check them first; after approval they will appear in the Gallery, in the \"From visitors\" album.", "तपाईंका तस्बिर पठाइयो। एडमिनले पहिले हेर्नेछन्; स्वीकृत भएपछि ती ग्यालरीको \"आगन्तुकबाट\" एल्बममा देखिनेछन्।")}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href={isStory ? "/stories" : "/gallery"} className="inline-flex min-h-[46px] items-center rounded-full bg-marigold px-6 font-semibold text-wood shadow-md hover:brightness-105 active:scale-95">
            {isStory ? tr("Browse stories", "कथाहरू हेर्नुहोस्") : tr("Open the gallery", "ग्यालरी हेर्नुहोस्")}
          </Link>
          <button type="button" onClick={reset} className="inline-flex min-h-[46px] items-center rounded-full border-2 border-wood/20 bg-cream px-6 font-semibold text-wood hover:bg-wood/5 active:scale-95">
            {tr("Share another", "अर्को साझा गर्नुहोस्")}
          </button>
        </div>
      </div>
    );
  }

  const placeOptions: [PlaceId, string][] = [
    ["22-dhara", tr("22 Dhara", "२२ धारा")],
    ["pyatho-ajima", tr("Pyatho Ajima", "प्याठो अजिमा")],
    ["ward-16", tr("Ward 16 in general", "वडा १६ समग्र")],

  ];

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="wood-frame space-y-6 rounded-3xl bg-paper p-5 text-wood shadow-xl sm:p-8">
      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" value={form.website} onChange={change} tabIndex={-1} autoComplete="off" /></label>
      </div>

      {/* photo */}
      <div>
        <p className={label}>
          {isStory ? tr("A photograph (optional)", "तस्बिर (ऐच्छिक)") : tr("Your photos", "तपाईंका तस्बिर")}
          {!isStory && " *"}
        </p>
        {picked.length < maxPhotos && (
          <label
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
            className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed px-4 py-7 text-center transition ${over ? "border-marigold bg-marigold/15" : "border-wood/25 bg-cream/60 hover:border-marigold hover:bg-cream"}`}
          >
            <Camera className="h-7 w-7 text-brick" aria-hidden />
            <span className="text-sm font-semibold">{tr("Tap to add a photo, or drop it here", "तस्बिर थप्न थिच्नुहोस् वा यहाँ छोड्नुहोस्")}</span>
            <span className="text-[11px] text-wood/60">{tr(`JPEG, PNG or WebP · up to ${maxPhotos} · location data is removed`, `JPEG, PNG वा WebP · बढीमा ${digits(maxPhotos, true)} · स्थान जानकारी हटाइन्छ`)}</span>
            <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label={tr("Add photos", "तस्बिर थप्नुहोस्")}
              onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          </label>
        )}
        {picked.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {picked.map((p, i) => (
              <div key={p.url} className="relative aspect-square overflow-hidden rounded-xl border border-wood/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={tr("Selected photo", "छानिएको तस्बिर")} className="h-full w-full object-cover" />
                <button type="button" onClick={() => removePhoto(i)} aria-label={tr("Remove photo", "तस्बिर हटाउनुहोस्")} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-wood/80 text-cream hover:bg-wood"><X className="h-3.5 w-3.5" /></button>
              </div>
            ))}
          </div>
        )}
        {errors.photos && <p className="mt-1 text-xs text-vermilion">{errors.photos}</p>}
      </div>

      {/* the story (or a caption for photos-only) */}
      <div>
        <label className={label} htmlFor="body">
          {isStory ? tr("Your story or memory", "तपाईंको कथा वा सम्झना") : tr("Caption (optional)", "क्याप्सन (ऐच्छिक)")}
          {isStory && " *"}
        </label>
        {isStory ? (
          <>
            <textarea id="body" name="body" rows={6} value={form.body} onChange={change} maxLength={8000}
              placeholder={tr("What do you remember? A festival, the water, a ritual, how the place has changed…", "तपाईंलाई के याद छ? कुनै चाडपर्व, पानी, पूजा वा स्थान कसरी फेरियो…")}
              className="w-full rounded-2xl border border-wood/20 bg-cream p-4 text-[15px] leading-relaxed text-wood focus:border-marigold focus:outline-none" />
            <p className={`mt-1 text-right text-[11px] ${form.body.trim().length >= MIN_STORY ? "text-wood/50" : "text-wood/60"}`}>{form.body.trim().length} / {MIN_STORY}+</p>
          </>
        ) : (
          <input id="body" name="body" value={form.body} onChange={change} maxLength={300} className={input} placeholder={tr("e.g. Baisdhara fair, around 1978", "उदा: बाइसधारा मेला, विसं २०३५")} />
        )}
        {errors.body && <p className="mt-1 text-xs text-vermilion">{errors.body}</p>}
      </div>

      {/* name + place */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">{tr("Your name", "तपाईंको नाम")} *</label>
          <input id="name" name="name" value={form.name} onChange={change} maxLength={60} autoComplete="name" className={input} placeholder={tr("e.g. Sita Shrestha", "उदा: सीता श्रेष्ठ")} />
          {errors.name && <p className="mt-1 text-xs text-vermilion">{errors.name}</p>}
        </div>
        <div>
          <label className={label} htmlFor="place">{tr("About which place?", "कुन स्थानबारे?")}</label>
          <select id="place" value={place} onChange={(e) => setPlace(e.target.value as PlaceId)} className={input}>
            {placeOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-wood/15 bg-cream/70 p-4 text-xs leading-relaxed">
        <label className="flex cursor-pointer items-center gap-3 text-wood">
          <input type="checkbox" name="private" checked={form.private} onChange={change} className="accent-brick" />
          <span>{tr("Keep my name private (show as “Anonymous Resident”)", "मेरो नाम गोप्य राख्नुहोस् (“स्थानीय बासिन्दा” देखाउनुहोस्)")}</span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 text-wood">
          <input type="checkbox" name="consent" checked={form.consent} onChange={change} className="mt-0.5 accent-brick" />
          <span>
            {tr(
              "I agree that an admin will review this before it is published, and that it will then be shown publicly in the Balaju Living Heritage archive. Any photos are mine or I have permission to share them.",
              "म सहमत छु कि प्रकाशन अघि एडमिनले जाँच्नेछन् र त्यसपछि यो बालाजु जीवित सम्पदा अभिलेखमा सार्वजनिक रूपमा देखाइनेछ। तस्बिरहरू मेरा हुन् वा साझा गर्ने अनुमति छ।",
            )} *
          </span>
        </label>
        {errors.consent && <p className="pl-7 text-xs text-vermilion">{errors.consent}</p>}
      </div>

      {serverError && <p role="alert" className="rounded-xl bg-vermilion/10 px-4 py-3 text-sm font-semibold text-brick-deep">{serverError}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href={isStory ? "/stories" : "/gallery"} className="relative after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] text-xs font-semibold text-wood/75 underline hover:text-wood">{tr("← Back", "← फर्कनुहोस्")}</Link>
        <button type="submit" disabled={busy} className="inline-flex min-h-[48px] items-center rounded-full bg-brick px-8 font-semibold text-cream shadow-md transition-all hover:bg-brick-deep active:scale-95 disabled:opacity-50">
          {busy ? tr("Sending…", "पठाउँदै…") : tr("Send for review", "समीक्षाका लागि पठाउनुहोस्")}
        </button>
      </div>
    </form>
  );
}
