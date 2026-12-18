import styled from "styled-components";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useCreateCabin } from "./useCreateCabin";
import { useUpdateCabin } from "./useUpdateCabin";

const FormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

function CreateCabinForm({ editCabin = {}, onCloseModal }) {
  // Destructure
  const { id, ...rest } = editCabin;
  // console.log(id, rest);
  console.log(editCabin);

  // Guard clause
  const session = Boolean(id); // true or false
  // console.log(Boolean(0)); // 1 - true, 0 - false

  // React hook form
  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: session && rest,
  });

  const { errors } = formState;
  // console.log(errors);

  // React query

  // 01. Create cabin
  const { createCabinMutate, isCreating } = useCreateCabin();

  // 02. Update cabin
  const [updateCabinMutate, isEditing] = useUpdateCabin();

  // Handlers 🖱️
  function handleOnSubmit(data) {
    // console.log(id);

    // update a cabin
    if (session) {
      // console.log("Session: ", session);
      // console.log(data);
      updateCabinMutate(
        // 1. The data (function args)
        { update: data, file: data?.image?.[0], id: id },

        // 2. Object of options
        {
          onSuccess: function (data) {
            console.log(data); // The data that the `updateCabinMutate` and `updateCapin` returns!

            // reset form fields here
            reset({
              name: "",
              maxCapacity: "",
              regularPrice: "",
              discount: "",
              description: "",
              image: null,
            });

            // Close modal
            onCloseModal?.();
          },
        },
      );
    } else {
      //Note: data is already an object i.e; {...}
      createCabinMutate(
        // 1. The data (function args)
        { cabin: data, file: data?.image[0] },

        // 2. Object of options
        {
          onSuccess: function (data) {
            reset(); // Note: You can reset the form field in this success
            // console.log(data); // The data that the supabase function returns!

            // Close modal window and the form
            onCloseModal?.();
          },

          onError: (error) => {
            console.error(error);
          },
        },
      );
    }
  }

  return (
    <Form
      onSubmit={handleSubmit(handleOnSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow>
        <Label htmlFor="name">Cabin name</Label>
        <Input
          type="text"
          disabled={isCreating || isEditing}
          id="name"
          {...register("name", { required: "This field is required" })}
        />

        {errors?.name?.message && <Error>{errors?.name?.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="maxCapacity">Maximum capacity</Label>
        <Input
          type="number"
          disabled={isCreating || isEditing}
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required",
            min: {
              value: 1,
              message: "The minimum capacity is 1",
            },
          })}
        />

        {errors?.maxCapacity?.message && (
          <Error>{errors?.maxCapacity?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="regularPrice">Regular price</Label>
        <Input
          type="number"
          disabled={isCreating || isEditing}
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required",
            min: {
              value: 100,
              message: "Minimum price is 100",
            },
          })}
        />

        {errors?.regularPrice?.message && (
          <Error>{errors?.regularPrice?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="discount">Discount</Label>
        <Input
          type="number"
          id="discount"
          disabled={isCreating || isEditing}
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",

            // Validate
            validate: function (value) {
              if (Number(value) >= Number(getValues("regularPrice"))) {
                return "Discount can not be greater than the regular price";
              }
            },
          })}
        />

        {errors?.discount?.message && (
          <Error>{errors?.discount?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="description">Description for website</Label>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description", { required: "This field is required" })}
        />

        {errors?.description?.message && (
          <Error>{errors?.description?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="image">Cabin photo</Label>
        <FileInput
          id="image"
          type="file"
          disabled={isCreating || isEditing}
          accept="image/*"
          {...register("image", {
            required: session ? false : "This field is required",
          })}
        />

        {errors?.image?.message && <Error>{errors?.image?.message}</Error>}
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isCreating || isEditing}>
          {session ? "Edit cabin" : "Add cabin"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
