import { Column, Heading, Text } from "@once-ui-system/core";
import { pageMeta } from "@/utils/pageMeta";

export const metadata = pageMeta({
  title: "Terms of Service | MakeWise",
  description:
    "How MakeWise projects work: written quotes and scope, payment, who owns the code, revisions, support and liability.",
  path: "/terms",
});

export default function Page() {
  return (
    <Column maxWidth="s" gap="24" paddingY="64" paddingX="16" fillWidth>
      <Heading as="h1" variant="display-strong-s">Terms of Service</Heading>
      <Text onBackground="neutral-weak" variant="body-default-s">
        Draft. Have this reviewed before relying on it. Last updated December 2026.
      </Text>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Quotes and scope</Heading>
        <Text as="p" onBackground="neutral-weak">Every project starts with a written scope and price. Work outside that scope is quoted separately before it begins.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Payment</Heading>
        <Text as="p" onBackground="neutral-weak">Payment terms are stated in each quote. Software licences such as the dental clinic plan are billed yearly or as a one-time lifetime fee, as chosen.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Ownership</Heading>
        <Text as="p" onBackground="neutral-weak">For websites and custom software, source code is handed over once the final payment is received, unless the quote says otherwise.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Revisions and support</Heading>
        <Text as="p" onBackground="neutral-weak">Each quote states the number of revision rounds and the support period included.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Liability</Heading>
        <Text as="p" onBackground="neutral-weak">We fix defects in delivered work that are reported within the agreed support period. Our total liability is limited to the amount paid for the project.</Text>
      </Column>
      <Column gap="8">
        <Heading as="h2" variant="heading-strong-l">Contact</Heading>
        <Text as="p" onBackground="neutral-weak">Questions about these terms: makewisedigitalsolution@gmail.com.</Text>
      </Column>
    </Column>
  );
}
