import { Column } from "@once-ui-system/core/components/Column";
import { Heading } from "@once-ui-system/core/components/Heading";
import { Text } from "@once-ui-system/core/components/Text";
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
        Last updated 1 January 2027.
      </Text>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">What we collect</Heading>
        <Text as="p" onBackground="neutral-weak">When you contact us by email or WhatsApp, we receive your name, email address or phone number, and the project details you send. The contact form opens your own email app with the message filled in, and this website keeps no copy of it.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Why we collect it</Heading>
        <Text as="p" onBackground="neutral-weak">Only to reply to you, prepare a quote and deliver the work you hire us for.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Who else handles it</Heading>
        <Text as="p" onBackground="neutral-weak">We never sell your details or share them with other businesses for their own use. Your messages reach us through Gmail and WhatsApp, and this website is hosted by Vercel. The globe on the home page loads its map from jsDelivr. These companies handle data under their own privacy policies. We would pass on your details only if the law requires it.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Cookies and tracking</Heading>
        <Text as="p" onBackground="neutral-weak">This website sets no cookies and uses no analytics or advertising trackers. If you change the colour theme or choose an email app, your browser remembers that choice on your device.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">How long we keep it</Heading>
        <Text as="p" onBackground="neutral-weak">We delete enquiries after 12 months, including emails and WhatsApp messages. Client project records are kept as long as needed for support and accounting.</Text>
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
