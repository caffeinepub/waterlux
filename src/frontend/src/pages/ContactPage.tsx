import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSubmitContact } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Loader2, Mail, Phone, MapPin } from 'lucide-react';
import type { ContactInfo } from '../backend';

type FormData = {
  name: string;
  emailOrPhone: string;
  message: string;
};

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const submitContact = useSubmitContact();

  const onSubmit = async (data: FormData) => {
    try {
      const contactInfo: ContactInfo = {
        name: data.name,
        emailOrPhone: data.emailOrPhone,
        message: data.message,
      };

      await submitContact.mutateAsync(contactInfo);
      toast.success('Message sent successfully!', {
        description: 'We will get back to you as soon as possible.',
      });
      reset();
    } catch (error) {
      toast.error('Failed to send message', {
        description: 'Please try again later.',
      });
    }
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions about our collections? We'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold">Email Us</h3>
                <p className="text-sm text-muted-foreground">info@waterlux.com</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold">Call Us</h3>
                <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold">Visit Us</h3>
                <p className="text-sm text-muted-foreground">
                  123 Fashion Street<br />
                  New York, NY 10001
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Label htmlFor="name">
                      Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="Your full name"
                      className="mt-2"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="emailOrPhone">
                      Email or Phone <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="emailOrPhone"
                      {...register('emailOrPhone', {
                        required: 'Email or phone is required',
                      })}
                      placeholder="your.email@example.com or +1234567890"
                      className="mt-2"
                    />
                    {errors.emailOrPhone && (
                      <p className="mt-1 text-sm text-destructive">
                        {errors.emailOrPhone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      {...register('message', { required: 'Message is required' })}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      className="mt-2"
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
