import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PROJECT_ID } from '@/config/site';
import { Loader2, MapPin, Mail, Phone } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid work email is required'),
  phone: z.string().min(5, 'Phone number is required'),
  company: z.string().min(2, 'Company name is required'),
  website: z.string().optional(),
  industry: z.string().optional(),
  productService: z.string().optional(),
  targetMarket: z.string().optional(),
  revenue: z.string().optional(),
  message: z.string().min(10, 'Please describe your current sales challenge'),
  contactMethod: z.string().min(1, 'Please select a preferred contact method'),
});

type ContactFormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '', email: '', phone: '', company: '', website: '',
      industry: '', productService: '', targetMarket: '', revenue: '',
      message: '', contactMethod: '',
    },
  });

  const onSubmit = async (values: ContactFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      // Build a comprehensive message string from the extended fields
      const extendedDetails = `
Extended Details:
Website: ${values.website || 'N/A'}
Industry: ${values.industry || 'N/A'}
Product/Service: ${values.productService || 'N/A'}
Target Market: ${values.targetMarket || 'N/A'}
Revenue Range: ${values.revenue || 'N/A'}
Preferred Contact: ${values.contactMethod}

Message:
${values.message}
      `.trim();

      const response = await fetch('https://studio.b2botix.ai/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          projectId: PROJECT_ID, 
          name: values.name, 
          email: values.email, 
          phone: values.phone, 
          company: values.company, 
          message: extendedDetails 
        })
      });

      if (!response.ok) throw new Error('Failed to submit request');
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError('There was an issue submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <Helmet>
        <title>Contact MOTSB2B | Request a B2B Pipeline Assessment</title>
        <meta name="description" content="Contact MOTSB2B to discuss your commercial challenges and evaluate if our B2B lead generation engine is right for your industrial business." />
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Col: Info */}
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold mb-4 block">Get in Touch</span>
              <h1 className="font-display font-bold text-white text-4xl lg:text-5xl tracking-tight mb-6">
                Start the Conversation.
              </h1>
              <p className="text-[var(--color-muted)] mb-12">
                We prefer to work with companies where we know we can drive impact. Fill out the assessment form, and our strategy team will review your commercial setup before we speak.
              </p>

              <div className="p-8 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[var(--color-border)] mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[rgba(6,106,171,0.1)] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">Headquarters</h3>
                    <address className="not-italic text-[var(--color-muted)] text-sm space-y-1">
                      <p>Beside Mahindra Showroom, First Floor</p>
                      <p>Reality Warehousing Pvt Ltd</p>
                      <p>Gat No.-1337/1, Pune-Nagar Road</p>
                      <p>Wagholi, Pune - 412207</p>
                      <p>Maharashtra, India</p>
                    </address>
                  </div>
                </div>
                
                <div className="border-t border-[var(--color-border)] pt-6 mt-6">
                  <p className="text-xs text-[var(--color-muted)] font-semibold">
                    MOTSB2B is an official commercial execution brand powered by MOTM Technologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Col: Form */}
            <div className="lg:col-span-8">
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {/* Subtle background texture */}
                <div className="absolute inset-0 bg-texture-panel opacity-50 pointer-events-none"></div>

                <div className="relative z-10">
                  {isSuccess ? (
                    <div className="py-20 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
                      <div className="w-20 h-20 rounded-full bg-[rgba(6,106,171,0.1)] flex items-center justify-center mb-6">
                        <div className="w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-xl font-bold">
                          ✓
                        </div>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white mb-4">Assessment Request Received</h2>
                      <p className="text-[var(--color-muted)] text-lg max-w-md">
                        Thank you for providing your details. Our strategy team will review your information and reach out shortly to schedule your initial consultation.
                      </p>
                    </div>
                  ) : (
                    <>
                      <h2 className="font-display font-bold text-2xl text-white mb-8 border-b border-[var(--color-border)] pb-4">
                        Pipeline Assessment Form
                      </h2>
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                          
                          {/* Core Details */}
                          <div className="space-y-6">
                            <h3 className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">1. Core Contact Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Full Name *</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Work Email *</FormLabel>
                                  <FormControl><Input type="email" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Phone Number *</FormLabel>
                                  <FormControl><Input type="tel" {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="company" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Company Name *</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}/>
                            </div>
                          </div>

                          {/* Business Context */}
                          <div className="space-y-6 pt-6 border-t border-[rgba(255,255,255,0.05)]">
                            <h3 className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">2. Business Context (Optional but Recommended)</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <FormField control={form.control} name="website" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Company Website</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="industry" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Primary Industry</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="productService" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Key Product / Service</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                </FormItem>
                              )}/>
                              <FormField control={form.control} name="targetMarket" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-[var(--color-muted)]">Target Market / Geographies</FormLabel>
                                  <FormControl><Input {...field} className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12" /></FormControl>
                                </FormItem>
                              )}/>
                            </div>
                          </div>

                          {/* The Challenge */}
                          <div className="space-y-6 pt-6 border-t border-[rgba(255,255,255,0.05)]">
                            <h3 className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">3. The Challenge</h3>
                            
                            <FormField control={form.control} name="revenue" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[var(--color-muted)]">Current Annual Revenue Range</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12">
                                      <SelectValue placeholder="Select a range" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-[var(--color-panel)] border-[var(--color-border)] text-white">
                                    <SelectItem value="under-1m">Under $1M (or equivalent INR)</SelectItem>
                                    <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                                    <SelectItem value="5m-20m">$5M - $20M</SelectItem>
                                    <SelectItem value="20m-plus">$20M+</SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormItem>
                            )}/>

                            <FormField control={form.control} name="message" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[var(--color-muted)]">Describe your current sales challenge *</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="E.g., We rely too much on referrals and need to build a predictable outbound engine for our new EPC division..." 
                                    className="resize-none h-32 bg-[rgba(255,255,255,0.02)] border-[var(--color-border)]" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}/>

                            <FormField control={form.control} name="contactMethod" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[var(--color-muted)]">Preferred Contact Method *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-[rgba(255,255,255,0.02)] border-[var(--color-border)] h-12">
                                      <SelectValue placeholder="Select method" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-[var(--color-panel)] border-[var(--color-border)] text-white">
                                    <SelectItem value="email">Email</SelectItem>
                                    <SelectItem value="phone">Phone Call</SelectItem>
                                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}/>
                          </div>

                          {error && (
                            <div className="p-4 rounded-xl bg-[rgba(205,62,45,0.1)] border border-[var(--color-accent-red)] text-[var(--color-accent-red)] font-semibold">
                              {error}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[var(--color-accent)] text-white px-8 py-5 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center disabled:opacity-50"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                                Submitting Request...
                              </>
                            ) : (
                              'Submit Assessment Request'
                            )}
                          </button>
                        </form>
                      </Form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
