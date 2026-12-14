import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";

export const LabSwitchLayouts = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Align right</span>
        <div className="flex flex-col divide-y rounded-md border">
          <Field orientation="horizontal" className="p-3">
            <FieldContent>
              <FieldLabel htmlFor="sw-row-dispatch">Auto dispatch</FieldLabel>
              <FieldDescription>Assign orders to nearby drivers automatically.</FieldDescription>
            </FieldContent>
            <Switch id="sw-row-dispatch" defaultChecked />
          </Field>
          <Field orientation="horizontal" className="p-3">
            <FieldContent>
              <FieldLabel htmlFor="sw-row-notify">Delay alerts</FieldLabel>
              <FieldDescription>Get notified of delays of 30 minutes or more.</FieldDescription>
            </FieldContent>
            <Switch id="sw-row-notify" />
          </Field>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Left</span>
        <div className="flex flex-col gap-3">
          <Field orientation="horizontal">
            <Switch id="sw-left-map" defaultChecked />
            <FieldLabel htmlFor="sw-left-map">Show on map</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="sw-left-done" />
            <FieldLabel htmlFor="sw-left-done">Hide completed orders</FieldLabel>
          </Field>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Cards</span>
        <FieldLabel htmlFor="sw-card-location">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Location sharing</FieldTitle>
              <FieldDescription>Show customers the driver’s current location.</FieldDescription>
            </FieldContent>
            <Switch id="sw-card-location" />
          </Field>
        </FieldLabel>
      </div>
    </div>
  );
};
