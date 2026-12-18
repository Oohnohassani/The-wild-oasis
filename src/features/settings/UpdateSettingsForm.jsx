import { useSettings } from "./useSettings";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Spinner from "../../ui/Spinner";
import { useUpdateSettings } from "./useUpdateSettings";

function UpdateSettingsForm() {
  const { settings, isLoading } = useSettings();
  const { updatesettings, isUpdating } = useUpdateSettings();
  // console.log(settings);

  // Destructure
  const {
    minBookingLength,
    maxBookingLength,
    maxGuestsPerBooking,
    breakfastPrice,
  } = settings || {};

  // Handlers 🖱️
  function handleUpdate(e) {
    // 001. Calculate values
    const { value } = e.target;
    const { name } = e.target;

    // 002. Create an object
    const update = {
      [name]: +value,
    };
    console.log(update);

    // Update remote api
    updatesettings(update);
  }

  // Spinner
  if (isLoading) return <Spinner />;

  // This time we are using UNCONTROLLED fields, so we will NOT store state
  return (
    <Form>
      <FormRow label="Minimum nights/booking">
        <Input
          type="number"
          name="minBookingLength"
          id="min-nights"
          defaultValue={minBookingLength}
          onBlur={(e) => handleUpdate(e)}
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow label="Maximum nights/booking">
        <Input
          type="number"
          name="maxBookingLength"
          id="max-nights"
          defaultValue={maxBookingLength}
          onBlur={(e) => handleUpdate(e)}
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow label="Maximum guests/booking">
        <Input
          type="number"
          name="maxGuestsPerBooking"
          id="max-guests"
          defaultValue={maxGuestsPerBooking}
          onBlur={(e) => handleUpdate(e)}
          disabled={isUpdating}
        />
      </FormRow>

      <FormRow label="Breakfast price">
        <Input
          type="number"
          name="breakfastPrice"
          id="breakfast-price"
          defaultValue={breakfastPrice}
          onBlur={(e) => handleUpdate(e)}
          disabled={isUpdating}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
