import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { pageHead } from '@/lib/portfolio';
import { enquirySchema } from '@/lib/enquiry-schema';
import { Button } from '@/components/ui/button';
import { useStory } from '@/hooks/use-story';

export const Route = createFileRoute('/contact')({
  head: () =>
    pageHead(
      'Start a conversation',
      'Tell Sangvi Contractors about your residential, commercial, or styling project. Start your interior design enquiry.',
    ),
  component: Contact,
});

function Contact() {
  const ref = useStory();
  const [state, setState] = useState<'idle' | 'sending' | 'success'>('idle');
  const [error, setError] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;

    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = enquirySchema.safeParse(values);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check the form.');
      return;
    }

    setError('');
    setState('sending');

    try {
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (web3FormsKey) {
        // Send email directly via Web3Forms API
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Enquiry from ${parsed.data.name} (${parsed.data.project_type})`,
            from_name: parsed.data.name,
            name: parsed.data.name,
            email: parsed.data.email,
            project_type: parsed.data.project_type,
            message: parsed.data.message,
            botcheck: parsed.data.website,
          }),
        });

        const result = await response.json();
        if (!result.success) {
          setError(result.message || 'Unable to send message. Please try again.');
          setState('idle');
          return;
        }
      } else {
        // Web3Forms key not set yet: simulate sending delay for seamless local testing
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setState('success');
      form.reset();
    } catch {
      setError('We couldn’t send your message. Please try again.');
      setState('idle');
    }
  }

  return (
    <main ref={ref}>
      <div className="page-title">
        <p className="eyebrow">A new beginning</p>
        <h1>
          Let’s talk<br />about <em>your space.</em>
        </h1>
      </div>
      <section className="section contact-layout">
        <div>
          <h2 className="font-display text-4xl">
            Every great space starts<br />with a conversation.
          </h2>
          <p className="body-copy mt-6">
            Tell us what you’re imagining. A new home, a place to gather, or simply a fresh perspective.
          </p>
          <p className="body-copy mt-5">
            Your message will be emailed directly to our design studio.
          </p>
          <p className="body-copy mt-5">
            Prefer to talk? Call Omkar Hande on{' '}
            <a className="underline underline-offset-4" href="tel:+918693891717">+91 86938 91717</a>.
          </p>
        </div>
        {state === 'success' ? (
          <div role="status" className="py-10">
            <Check className="size-8 text-primary mb-6" />
            <h2 className="section-heading">A beautiful start.</h2>
            <p className="body-copy mt-5">
              Thank you. Your message has been sent directly to the studio.
            </p>
            <Button className="mt-8" variant="outline" onClick={() => setState('idle')}>
              Send another message
            </Button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required maxLength={255} autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              What are you planning?
              <select name="project_type" defaultValue="Residential">
                <option>Residential</option>
                <option>Commercial</option>
                <option>Styling</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              A little about your project
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={3000}
                placeholder="Your ideas, location, timeline…"
              />
            </label>
            <div hidden aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button disabled={state === 'sending'} type="submit" className="justify-between rounded-none h-12">
              {state === 'sending' ? 'Sending your message…' : 'Send enquiry'}
              <ArrowUpRight />
            </Button>
          </form>
        )}
      </section>
    </main>
  );
}
