/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  displayName?: string
  subject?: string
  message?: string
}

const AdminMessageEmail = ({ displayName = 'there', subject, message = '' }: Props) => {
  const heading = subject?.trim() || 'A message from SmartPantry AI'
  const paragraphs = message.split(/\r?\n/).filter((line) => line.trim())

  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>{heading}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={brandRow}>
            <Text style={brand}>SmartPantry AI</Text>
          </Section>
          <Heading style={h1}>{heading}</Heading>
          <Text style={greeting}>Hi {displayName?.trim() || 'there'},</Text>
          {(paragraphs.length ? paragraphs : ['You have a new account message from SmartPantry AI.']).map(
            (paragraph, index) => (
              <Text key={index} style={messageText}>
                {paragraph}
              </Text>
            ),
          )}
          <Button style={button} href="https://smartpantryai.co/app">
            Open SmartPantry AI
          </Button>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: AdminMessageEmail,
  subject: (data: Props) => data.subject?.trim() || 'A message from SmartPantry AI',
  displayName: 'Admin account message',
  previewData: {
    displayName: 'Nathan',
    subject: 'A quick note about your account',
    message: 'Thanks for being part of SmartPantry AI.\nThis is an example of an individual account message.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: '"DM Sans", "Segoe UI", Arial, sans-serif' }
const container = { padding: '24px 25px 32px', maxWidth: '560px', margin: '0 auto' }
const brandRow = { borderBottom: '1px solid #e4e8df', marginBottom: '24px' }
const brand = { color: '#26734b', fontSize: '16px', fontWeight: 'bold' as const, margin: '0 0 16px' }
const h1 = { color: '#17231b', fontSize: '22px', lineHeight: '1.3', margin: '0 0 20px' }
const greeting = { color: '#26372c', fontSize: '15px', lineHeight: '1.6', margin: '0 0 12px' }
const messageText = { color: '#46534a', fontSize: '15px', lineHeight: '1.65', margin: '0 0 12px', whiteSpace: 'pre-wrap' as const }
const button = {
  backgroundColor: '#26734b',
  borderRadius: '12px',
  color: '#ffffff',
  display: 'inline-block',
  fontSize: '14px',
  fontWeight: 'bold' as const,
  marginTop: '12px',
  padding: '12px 20px',
  textDecoration: 'none',
}
