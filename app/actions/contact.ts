'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitContactForm(prevState: any, formData: FormData) {
  // Add null check for formData
  if (!formData) {
    return {
      success: false,
      error: 'Form data is missing. Please try again.'
    }
  }

  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const email = formData.get('email') as string
  const company = formData.get('company') as string
  const message = formData.get('message') as string

  // Basic validation
  if (!firstName || !lastName || !email || !message) {
    return {
      success: false,
      error: 'Please fill in all required fields.'
    }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return {
      success: false,
      error: 'Please enter a valid email address.'
    }
  }

  try {
    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'info@savantedge.net',
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
      `,
      // Also send a plain text version
      text: `
        New Contact Form Submission
        
        Name: ${firstName} ${lastName}
        Email: ${email}
        Company: ${company || 'Not provided'}
        
        Message:
        ${message}
        
        Submitted at: ${new Date().toLocaleString()}
      `
    })

    if (error) {
      console.error('Resend error:', error)
      return {
        success: false,
        error: 'Failed to send email. Please try again or contact us directly at info@savantedge.net'
      }
    }

    console.log('Email sent successfully:', data)

    return {
      success: true,
      message: 'Thank you for your message! We\'ll get back to you within 24 hours.'
    }

  } catch (error) {
    console.error('Contact form error:', error)
    return {
      success: false,
      error: 'Something went wrong. Please try again or contact us directly at info@savantedge.net'
    }
  }
}
