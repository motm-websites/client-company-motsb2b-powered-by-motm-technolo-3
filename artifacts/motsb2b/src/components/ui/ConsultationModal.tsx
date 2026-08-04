import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PROJECT_ID } from '@/config/site';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid work email is required'),
  phone: z.string().min(5, 'Phone number is required'),
  company: z.string().min(2, 'Company name is required'),
  message: z.string().min(10, 'Please describe your current sales challenge'),
  contactMethod: z.string().min(1, 'Please select a preferred contact method'),
});

export type ConsultationFormData = z.infer<typeof formSchema>;

interface ConsultationModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  prefill?: {
    service?: string;
    industry?: string;
  };
}

export function ConsultationModal({ isOpen, onOpenChange, prefill }: ConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<ConsultationFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: prefill?.service 
        ? `I am interested in discussing your ${prefill.service} services.` 
        : prefill?.industry 
        ? `I am interested in exploring solutions for the ${prefill.industry} industry.`
        : '',
      contactMethod: '',
    },
  });

  // Reset form when opened with new prefill
  React.useEffect(() => {
    if (isOpen) {
      if (prefill?.service || prefill?.industry) {
        form.setValue('message', prefill.service 
          ? `I am interested in discussing your ${prefill.service} services.` 
          : `I am interested in exploring solutions for the ${prefill.industry} industry.`
        );
      }
      setIsSuccess(false);
      setError(null);
    }
  }, [isOpen, prefill, form]);

  const onSubmit = async (values: ConsultationFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch('https://studio.b2botix.ai/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          projectId: PROJECT_ID, 
          name: values.name, 
          email: values.email, 
          phone: values.phone, 
          company: values.company, 
          message: `${values.message}\n\nPreferred Contact: ${values.contactMethod}` 
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      setIsSuccess(true);
      form.reset();
      // Optional auto-close after success
      // setTimeout(() => onOpenChange(false), 3000);
    } catch (err) {
      setError('There was an issue submitting your request. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl tracking-tight">Request a Pipeline Plan</DialogTitle>
          <DialogDescription className="text-[var(--color-muted)] font-sans">
            Tell us about your current commercial setup, and we'll evaluate if MOTSB2B is the right partner for your growth.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 rounded-full bg-[rgba(6,106,171,0.1)] flex items-center justify-center mb-6">
              <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white">
                ✓
              </div>
            </div>
            <h3 className="font-display text-xl font-bold mb-2">Request Received</h3>
            <p className="text-[var(--color-muted)] max-w-sm">
              Our team will review your details and contact you shortly to schedule an initial consultation.
            </p>
            <button 
              onClick={() => onOpenChange(false)}
              className="mt-8 bg-[var(--color-surface)] border border-[var(--color-border)] text-white px-6 py-2 rounded-xl hover:border-[var(--color-accent)] transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus-visible:ring-[var(--color-accent)]" />
                      </FormControl>
                      <FormMessage className="text-[var(--color-accent-red)]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Work Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@company.com" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus-visible:ring-[var(--color-accent)]" />
                      </FormControl>
                      <FormMessage className="text-[var(--color-accent-red)]" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Engineering Corp Ltd" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus-visible:ring-[var(--color-accent)]" />
                      </FormControl>
                      <FormMessage className="text-[var(--color-accent-red)]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Phone</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+91 98765 43210" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus-visible:ring-[var(--color-accent)]" />
                      </FormControl>
                      <FormMessage className="text-[var(--color-accent-red)]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="contactMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Preferred Contact Method</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus:ring-[var(--color-accent)]">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-[var(--color-panel)] border-[var(--color-border)] text-white">
                        <SelectItem value="email" className="hover:bg-[rgba(255,255,255,0.05)] focus:bg-[rgba(255,255,255,0.05)]">Email</SelectItem>
                        <SelectItem value="phone" className="hover:bg-[rgba(255,255,255,0.05)] focus:bg-[rgba(255,255,255,0.05)]">Phone Call</SelectItem>
                        <SelectItem value="whatsapp" className="hover:bg-[rgba(255,255,255,0.05)] focus:bg-[rgba(255,255,255,0.05)]">WhatsApp</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-[var(--color-accent-red)]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider">Current Sales Challenge</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Briefly describe what you're trying to solve..." 
                        className="resize-none h-24 bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] focus-visible:ring-[var(--color-accent)]" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-[var(--color-accent-red)]" />
                  </FormItem>
                )}
              />

              {error && (
                <div className="p-3 rounded-lg bg-[rgba(205,62,45,0.1)] border border-[var(--color-accent-red)] text-sm text-[var(--color-accent-red)]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--color-accent)] text-white px-6 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Request Consultation'
                )}
              </button>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
