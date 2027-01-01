import { Button } from "@once-ui-system/core/components/Button";
import { Column } from "@once-ui-system/core/components/Column";
import { Heading } from "@once-ui-system/core/components/Heading";
import { Row } from "@once-ui-system/core/components/Row";
import { Text } from "@once-ui-system/core/components/Text";

export default function NotFound() {
  return (
    <Column as="section" fill center paddingBottom="160" gap="16">
      <Text variant="display-strong-xl">404</Text>
      <Heading variant="display-default-xs">Page not found</Heading>
      <Text onBackground="neutral-weak">This page has moved or never existed.</Text>
      <Row gap="12" paddingTop="16">
        <Button href="/" variant="primary" size="m">Back to home</Button>
        <Button href="/services" variant="secondary" size="m">See services</Button>
      </Row>
    </Column>
  );
}
