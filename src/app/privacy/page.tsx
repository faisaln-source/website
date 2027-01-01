import { Column, Heading, Text } from "@once-ui-system/core";
import { pageMeta } from "@/utils/pageMeta";

export const metadata = pageMeta({
  title: "Privacy Policy | MakeWise",
  description:
    "What MakeWise collects when you contact us, why we keep it, how long we keep it, and how to see, correct or delete it.",
  path: "/privacy",
});

export default function Page() {
  return (
    <Column maxWidth="s" gap="24" paddingY="64" paddingX="16" fillWidth>
      <Heading as="h1" variant="display-strong-s">Privacy Policy</Heading>
      <Text onBackground="neutral-weak" variant="body-default-s">
        Draft. Have this reviewed before relying on it. Last updated December 2026.
      </Text>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">What we collect</Heading>
        <Text as="p" onBackground="neutral-weak">When you use the contact form, WhatsApp or email, we receive your name, email address, phone number and the project details you send. We do not sell this information.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Why we collect it</Heading>
        <Text as="p" onBackground="neutral-weak">Only to reply to you, prepare a quote and deliver the work you hire us for.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">How long we keep it</Heading>
        <Text as="p" onBackground="neutral-weak">Enquiries are kept for up to 12 months. Client project records are kept as long as needed for support and accounting.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Your choices</Heading>
        <Text as="p" onBackground="neutral-weak">Email makewisedigitalsolution@gmail.com to see, correct or delete what we hold about you.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Contact</Heading>
        <Text as="p" onBackground="neutral-weak">MakeWise Digital Solutions, Kerala, India. makewisedigitalsolution@gmail.com, +91 70120 80365.</Text>
      </Column>
    </Column>
  );
}
